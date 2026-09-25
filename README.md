# PashuSahaya (National Livestock Surveillance Grid) 🇮🇳

**Developed by Dipanjan**  
**SIH 2026 Prototype** | **Problem Statement:** SIH26128  
**Intelligent Livestock Disease Surveillance & Early-Warning Web Platform**  
For the Department of Animal Husbandry & Dairying (AHD), Govt. of India.

---

## 🇮🇳 What it does

PashuSahaya turns every farmer's phone into a disease-surveillance sensor, integrating directly with a highly formal, Government-standard enterprise command center. A farmer describes symptoms or uploads a photo of a sick animal, and the system acts as a national early-warning grid.

1. **Identifies the disease** — a CNN image classifier (MobileNetV2) and a rule-based symptom engine fuse for a single confident diagnosis.
2. **Gives an actionable plan** — first aid, drugs & dosage, recovery timeline, cost.
3. **Adds outbreak intelligence** — nearby cases, vaccination coverage, weather risk, herd-risk assessment.
4. **Explains it naturally** — an optional Gemini LLM rephrases facts into warm, plain language in the farmer's tongue.
5. **Feeds government surveillance** — reports flow into a DBSCAN spatial-clustering engine that flags emerging outbreak clusters and auto-alerts block veterinary officers on their official dashboards.
6. **WhatsApp Bot Integration** — Fully integrated WhatsApp Web JS bot allowing offline farmers to report via messaging.

This is **surveillance and epidemic-prevention infrastructure**, heavily utilizing strict Government of India enterprise design standards (NIC-style layouts, formal left-border accents, no consumer-app bubbly UI).

---

## 🏗️ Architecture

Five services, wired front-to-back:

```text
Browser ──▶ Frontend (nginx :80) ──▶ Backend (Spring :8080) ──▶ AI service (FastAPI :5000)
                                            │                          │
WhatsApp ──▶ WhatsApp Bot (Node) ───────────┴──────────────────────────┴──▶ PostgreSQL+PostGIS :5432
```

* **Frontend:** React 18, Vite, Tailwind, Lucide, React-Leaflet. Strict Government Enterprise aesthetic.
* **Backend:** Java 21, Spring Boot 3, Spring Security (JWT). Proxies AI endpoints, owns cases/alerts.
* **AI service:** Python, FastAPI. CNN image detector, DBSCAN clustering, Gemini Flash LLM.
* **WhatsApp Bot:** Node.js + Puppeteer (whatsapp-web.js). Persistent `wa-session` mapped via Docker.
* **Database:** PostgreSQL 16 + PostGIS.

---

## 🚀 One-command deploy (recommended)

```bash
docker compose up --build -d
```

That builds and starts all five services in the right order with persistent volumes. Open **http://localhost**.

* **Frontend:** http://localhost (port 80 / 443)
* **Backend API:** http://localhost:8080
* **AI service:** http://localhost:5000
* **WhatsApp Bot:** Runs headless in the background (Scan QR once in logs, session persists automatically).

### Optional: Enable LLM & WhatsApp Bot
Get API keys at https://aistudio.google.com/apikey.
Ensure `./whatsapp-bot/.env` and `./Ai/Dockerfile` envs are populated.

---

## 🔑 Demo credentials (seeded)

Login uses **username** (not email). All accounts below are auto-seeded.

| Role              | Username  | Password    |
| ----------------- | --------- | ----------- |
| Admin             | `admin`   | `admin123`  |
| Veterinarian      | `vet1`    | `vet123`    |
| Farmer            | `farmer1` | `farmer123` |

---

## 👨‍💻 Author
**Dipanjan**  
This repository represents the official codebase prepared for the SIH 2026 evaluation.
