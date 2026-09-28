-- =============================================================================
--  PashuSahaya - seed data
-- =============================================================================
--  IMPORTANT: this file contains NO CREATE TABLE statements.
--
--  The canonical schema is defined by the JPA entities in
--  backend/src/main/java/com/pashuraksha/api/**  and is created automatically by
--  Hibernate on first boot (spring.jpa.hibernate.ddl-auto=update).
--
--  The older database/init.sql is a legacy design that no longer matches the
--  entities (e.g. it models `locations` as service centres with
--  village/block/district, whereas the Location entity models an
--  administrative hierarchy of VILLAGE/BLOCK/DISTRICT/STATE with a unique
--  `code`). It is therefore NOT loaded.
--
--  Columns below follow the entities exactly:
--    User     -> username, email, password, role, enabled
--    Location -> name, type, code, parent_code, latitude, longitude
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Demo users. Every account uses the password: password123
--
-- NOTE: the bcrypt hashes previously stored in database/init.sql were invalid
-- placeholders (they failed a bcrypt salt check), so no account could ever log
-- in. The hashes below are real BCryptPasswordEncoder output.
-- -----------------------------------------------------------------------------
INSERT INTO users (username, email, password, role, enabled) VALUES
('admin',    'admin@pashuraksha.gov.in',    '$2b$10$gVB2wtySnEF0wyRF.bocIuKaS5J8fP09W/oh2UeY.uKP85jPX8YPi', 'ADMIN',            TRUE),
('vet1',     'vet1@pashuraksha.gov.in',     '$2b$10$GkYHtkKGkuFTj.u4OO32QeNBKVu1Wl4zm4OxFd.HFJkF1URSq.pd6', 'VETERINARIAN',     TRUE),
('vet2',     'vet2@pashuraksha.gov.in',     '$2b$10$Wqk1ag9yjwctfONTD44R3.Y/msU3vVMNaPnwn9HaxvGOlmgt2x1u.', 'VETERINARIAN',     TRUE),
('field1',   'field1@pashuraksha.gov.in',   '$2b$10$LkM9QrgyBZc0NoXD6JjGDOkT/beRyleNqwieSu9TOpfcZ0bL5AcJy', 'FIELD_OFFICER',    TRUE),
('field2',   'field2@pashuraksha.gov.in',   '$2b$10$UUguxHgVqVHjZHhperu/quK1ZHScSibLbVN7Qqzcp.KgALHkROhpe', 'FIELD_OFFICER',    TRUE),
('farmer1',  'farmer1@gmail.com',           '$2b$10$QgLSpXaO.NTuHjZipm1OgOFUmuBw5vWL05dx2tILuqC/gV8DksVSi', 'FARMER',           TRUE),
('farmer2',  'farmer2@gmail.com',           '$2b$10$JBLTakj.1bzSXNnjo5bsv.TZaZ9.qqf9MfN4eCvbWb5VYcj7nHVXa', 'FARMER',           TRUE),
('farmer3',  'farmer3@gmail.com',           '$2b$10$klF8.i9t9e2psw7ZStcS3ORNGrpKryXpXUXqJ47BWg4hCSHUJ37mS', 'FARMER',           TRUE),
('lab1',     'lab1@pashuraksha.gov.in',     '$2b$10$VmVaoxWnJYHv5L9Suqi8jeEQVZFPP6OkSMr.cbE.83fZoHMkGh4ZS', 'LAB_TECHNICIAN',  TRUE),
('govt1',    'govt1@pashuraksha.gov.in',    '$2b$10$Lse7eXJfEti3CL3tF5tJPufy7LT3u/ddsrepX7vJ4.C4Pi5XJS2i6', 'GOVT_OFFICIAL',    TRUE);

-- -----------------------------------------------------------------------------
-- Administrative locations (Madhya Pradesh). The geometry column is left NULL:
-- it is nullable, and seeding real district boundaries is out of scope.
-- -----------------------------------------------------------------------------
INSERT INTO locations (name, type, code, parent_code, latitude, longitude) VALUES
('Madhya Pradesh', 'STATE',    'IN-MP',        NULL,     23.2599, 77.4126),
('Bhopal',         'DISTRICT', 'IN-MP-BPL',    'IN-MP',  23.2599, 77.4126),
('Raisen',         'DISTRICT', 'IN-MP-RAI',    'IN-MP',  23.3342, 77.7806),
('Vidisha',        'DISTRICT', 'IN-MP-VID',    'IN-MP',  23.5244, 77.8145),
('Sehore',         'DISTRICT', 'IN-MP-SEH',    'IN-MP',  23.1979, 77.0851),
('Narsinghpur',    'DISTRICT', 'IN-MP-NAR',    'IN-MP',  22.9522, 79.1913),
('Bhopal North',   'BLOCK',    'IN-MP-BPL-N01','IN-MP-BPL', 23.2599, 77.4126),
('Bhopal South',   'BLOCK',    'IN-MP-BPL-S01','IN-MP-BPL', 23.2599, 77.4126),
('Raisen Rural',   'VILLAGE',  'IN-MP-RAI-R01','IN-MP-RAI', 23.3342, 77.7806);
