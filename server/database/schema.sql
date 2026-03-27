-- ============================================================
-- VoxDial MySQL Schema
-- Run: mysql -u root -p translation_system < schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS translation_system;
USE translation_system;

-- ── Languages ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS languages (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  iso_code    VARCHAR(10)  UNIQUE NOT NULL,
  name        VARCHAR(100) NOT NULL,
  native_name VARCHAR(100),
  script      VARCHAR(50)  DEFAULT 'Latin',
  direction   VARCHAR(5)   DEFAULT 'ltr',
  region      VARCHAR(100)
);

-- ── Dialects ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS dialects (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  language_id    INT          NOT NULL,
  name           VARCHAR(100) NOT NULL,
  code           VARCHAR(20)  UNIQUE NOT NULL,
  region         VARCHAR(100),
  slang_level    VARCHAR(20)  DEFAULT 'standard',
  vocabulary_map JSON,
  phrase_map     JSON,
  phonetic_map   JSON,
  grammar_rules  JSON,
  FOREIGN KEY (language_id) REFERENCES languages(id) ON DELETE CASCADE
);

-- ── Voice Profiles ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS voice_profiles (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  language_id INT          NOT NULL,
  dialect_id  INT,
  name        VARCHAR(100) NOT NULL,
  provider    VARCHAR(50)  NOT NULL,
  voice_id    VARCHAR(100) NOT NULL,
  gender      VARCHAR(20)  DEFAULT 'neutral',
  tone        VARCHAR(50)  DEFAULT 'standard',
  FOREIGN KEY (language_id) REFERENCES languages(id) ON DELETE CASCADE,
  FOREIGN KEY (dialect_id)  REFERENCES dialects(id)  ON DELETE SET NULL
);

-- ── Users ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) UNIQUE NOT NULL,
  email         VARCHAR(150) UNIQUE NOT NULL,
  password_hash TEXT         NOT NULL,
  role          VARCHAR(20)  DEFAULT 'user',
  created_at    DATETIME     DEFAULT CURRENT_TIMESTAMP
);

-- ── Translation Logs ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS translation_logs (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  user_id         INT,
  language_id     INT,
  source_text     TEXT,
  translated_text TEXT,
  created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id)     REFERENCES users(id)     ON DELETE SET NULL,
  FOREIGN KEY (language_id) REFERENCES languages(id) ON DELETE SET NULL
);