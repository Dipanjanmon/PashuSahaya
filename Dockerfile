# syntax=docker/dockerfile:1.4
# =============================================================================
#  PashuSahaya / PashuRaksha  —  SINGLE all-in-one image
# =============================================================================
#  One container runs the whole product:
#     - PostgreSQL 16 + PostGIS 3   (data)
#     - Spring Boot API             (:8080)
#     - React/Vite frontend (nginx)(:80)
#
#  No docker-compose, no separate per-service images.
#  The Python AI service is intentionally NOT bundled (not needed for the
#  core app to boot).
#
#  Build:  docker build -t pashusahaya .
#  Run:    docker run -d --name pashusahaya -p 8080:8080 -p 80:80 pashusahaya
#  Stop:   docker stop pashusahaya
# =============================================================================


# ---------------------------------------------------------------- 1. frontend
FROM node:20-bookworm-slim AS frontend
WORKDIR /src
COPY Frontent/package.json Frontent/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY Frontent/ ./
RUN npm run build


# ----------------------------------------------------------------- 2. backend
FROM maven:3.9-eclipse-temurin-21 AS backend
WORKDIR /src
COPY backend/pom.xml ./
RUN mvn -B -q dependency:go-offline
COPY backend/src ./src
RUN mvn -B -q clean package -DskipTests


# ------------------------------------------------- 3. runtime (all-in-one)
FROM eclipse-temurin:21-jre-jammy

ENV DEBIAN_FRONTEND=noninteractive \
    LANG=en_US.UTF-8 \
    TZ=Asia/Kolkata \
    DB_NAME=pashuraksha \
    DB_USER=admin \
    DB_PASS=password \
    JAVA_OPTS="-XX:+UseContainerSupport -Xms256m -Xmx768m"

# PostgreSQL 16 + PostGIS 3 from PGDG, plus nginx and supervisor
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
        ca-certificates curl gnupg locales tzdata nginx supervisor \
 && install -d /usr/share/postgresql-common/pgdg \
 && curl -fsSL https://www.postgresql.org/media/keys/ACCC4CF8.asc \
        -o /usr/share/postgresql-common/pgdg/apt.postgresql.org.asc \
 && echo "deb [signed-by=/usr/share/postgresql-common/pgdg/apt.postgresql.org.asc] http://apt.postgresql.org/pub/repos/apt jammy-pgdg main" \
        > /etc/apt/sources.list.d/pgdg.list \
 && apt-get update \
 && apt-get install -y --no-install-recommends \
        postgresql-16 postgresql-client-16 postgresql-16-postgis-3 \
 && rm -rf /var/lib/apt/lists/* \
 && locale-gen en_US.UTF-8

# ---- application payload -------------------------------------------------
WORKDIR /app
COPY --from=backend  /src/target/pashuraksha-api-1.0.0-SNAPSHOT.jar /app/backend/app.jar
COPY --from=frontend /src/dist /usr/share/nginx/html
COPY database/seed.sql /app/seed.sql

# ---- nginx: serve the SPA, reverse-proxy /api/ to the backend ------------
RUN rm -f /etc/nginx/sites-enabled/default
COPY <<'NGINX' /etc/nginx/conf.d/default.conf
server {
    listen 80;
    server_name _;
    client_max_body_size 50M;

    root /usr/share/nginx/html;
    index index.html;

    # Everything under /api/ goes to the Spring Boot backend in this same container
    location /api/ {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 60s;
    }

    # SPA fallback
    location / {
        try_files $uri $uri/ /index.html;
    }
}
NGINX

# ---- first-boot database preparation -------------------------------------
# NOTE: no schema is created here. The JPA entities are the single source of
# truth and Hibernate builds the tables on first boot (ddl-auto=update). This
# file only creates the role, the database and the PostGIS/uuid extensions.
COPY <<'INIT' /app/init-db.sh
#!/usr/bin/env bash
set -euo pipefail

log() { echo "[init-db] $*"; }

log "starting PostgreSQL 16 cluster..."
pg_ctlcluster 16 main start

log "ensuring role '${DB_USER}' exists..."
su postgres -c "psql -v ON_ERROR_STOP=1 -qtAX" <<SQL
DO \$\$ BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = '${DB_USER}') THEN
    CREATE ROLE ${DB_USER} LOGIN SUPERUSER PASSWORD '${DB_PASS}';
  ELSE
    ALTER ROLE ${DB_USER} LOGIN SUPERUSER PASSWORD '${DB_PASS}';
  END IF;
END \$\$;
SQL

if ! su postgres -c "psql -qtAX -c \"SELECT 1 FROM pg_database WHERE datname='${DB_NAME}'\"" | grep -q 1; then
  su postgres -c "createdb -O ${DB_USER} ${DB_NAME}"
  log "database '${DB_NAME}' created"
fi

# PostGIS must exist before Hibernate creates the geometry columns.
log "enabling extensions..."
su postgres -c "psql -v ON_ERROR_STOP=1 -d ${DB_NAME} -c 'CREATE EXTENSION IF NOT EXISTS postgis; CREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";'"

log "stopping PostgreSQL (supervisord will own it from here)"
pg_ctlcluster 16 main stop || true
INIT
RUN chmod +x /app/init-db.sh

# ---- seed demo data, but only once Hibernate has built the schema ---------
COPY <<'SEED' /app/seed-db.sh
#!/usr/bin/env bash
set -euo pipefail

log() { echo "[seed-db] $*"; }

pg_isready -h 127.0.0.1 -p 5432 -q || pg_ctlcluster 16 main start

# Wait for Hibernate to create the schema.
for _ in $(seq 1 120); do
  if [ "$(su postgres -c "psql -qtAX -d ${DB_NAME} -c \"SELECT to_regclass('public.users')\"")" = "users" ]; then
    break
  fi
  sleep 2
done

if [ "$(su postgres -c "psql -qtAX -d ${DB_NAME} -c \"SELECT to_regclass('public.users')\"")" != "users" ]; then
  log "ERROR: Hibernate never created the users table"
  exit 1
fi

if [ "$(su postgres -c "psql -qtAX -d ${DB_NAME} -c 'SELECT count(*) FROM users'")" = "0" ]; then
  log "loading demo users and locations..."
  su postgres -c "psql -v ON_ERROR_STOP=1 -d ${DB_NAME} -f /app/seed.sql"
  log "seed data loaded"
else
  log "data already present - skipping seed"
fi
SEED
RUN chmod +x /app/seed-db.sh

# ---- service start helpers ----------------------------------------------
COPY <<'PGSTART' /app/pg-start.sh
#!/usr/bin/env bash
# Idempotent: only start the cluster if it is not already up.
# NOTE: pg_ctlcluster has no -w flag on Ubuntu 22.04, so wait via pg_isready.
if pg_isready -h 127.0.0.1 -p 5432 -q; then
  echo "[pg-start] cluster already running"
  exit 0
fi
pg_ctlcluster 16 main start
for _ in $(seq 1 60); do
  if pg_isready -h 127.0.0.1 -p 5432 -q; then
    echo "[pg-start] cluster is accepting connections"
    exit 0
  fi
  sleep 1
done
echo "[pg-start] ERROR: cluster did not become ready" >&2
exit 1
PGSTART

COPY <<'BESTART' /app/backend-start.sh
#!/usr/bin/env bash
set -e
# Block until Postgres is actually accepting connections, so the app never
# crashes on a cold start.
for _ in $(seq 1 90); do
  if pg_isready -h 127.0.0.1 -p 5432 -U "$DB_USER" -d "$DB_NAME" -q; then
    break
  fi
  sleep 2
done
exec java $JAVA_OPTS -jar /app/backend/app.jar
BESTART

RUN chmod +x /app/pg-start.sh /app/backend-start.sh

# ---- supervisor: postgres + backend + nginx ------------------------------
RUN mkdir -p /etc/supervisor/conf.d
COPY <<'SUPERVISOR' /etc/supervisor/conf.d/supervisord.conf
[supervisord]
nodaemon=true
logfile=/var/log/supervisord.log
pidfile=/var/run/supervisord.pid
user=root

[program:postgresql]
command=/app/pg-start.sh
autostart=true
autorestart=false
startsecs=10
priority=10
stdout_logfile=/dev/stdout
stdout_logfile_maxbytes=0
stderr_logfile=/dev/stderr
stderr_logfile_maxbytes=0

[program:backend]
command=/app/backend-start.sh
autostart=true
autorestart=true
startsecs=30
priority=20
stdout_logfile=/dev/stdout
stdout_logfile_maxbytes=0
stderr_logfile=/dev/stderr
stderr_logfile_maxbytes=0

[program:nginx]
command=/usr/sbin/nginx -g "daemon off;"
autostart=true
autorestart=true
startsecs=5
priority=30
stdout_logfile=/dev/stdout
stdout_logfile_maxbytes=0
stderr_logfile=/dev/stderr
stderr_logfile_maxbytes=0
SUPERVISOR

# ---- entrypoint ---------------------------------------------------------
COPY <<'ENTRY' /app/entrypoint.sh
#!/usr/bin/env bash
set -euo pipefail

echo "==============================================="
echo "  PashuSahaya - all-in-one container"
echo "==============================================="
echo "  Web UI    : http://localhost"
echo "  REST API  : http://localhost:8080"
echo "  Database  : localhost:5432 (${DB_NAME} / ${DB_USER})"
echo "==============================================="

/app/init-db.sh

# Hibernate builds the schema when the API boots, so the seed has to wait for
# the tables to appear. Run it in the background while supervisord comes up.
/app/seed-db.sh &

echo ">>> starting supervisord (postgresql, backend, nginx)"
exec /usr/bin/supervisord -c /etc/supervisor/conf.d/supervisord.conf
ENTRY
RUN chmod +x /app/entrypoint.sh

EXPOSE 80 8080

# /api/v1/locations is a permitAll route, so a 200 here proves the API is up.
HEALTHCHECK --interval=15s --timeout=5s --start-period=120s --retries=10 \
    CMD curl -fsS -o /dev/null http://127.0.0.1:8080/api/v1/locations || exit 1

ENTRYPOINT ["/app/entrypoint.sh"]
