-- Visitor analytics table.
-- Cookieless, server-side. One row per page view.
-- Run this once against your Vercel Postgres / Neon database,
-- or rely on the idempotent ensureTable() in lib/analytics.ts.

CREATE TABLE IF NOT EXISTS visits (
  id            BIGSERIAL PRIMARY KEY,
  ts            TIMESTAMPTZ  NOT NULL DEFAULT now(),
  path          TEXT         NOT NULL,
  country       TEXT,
  city          TEXT,
  region        TEXT,
  ip            TEXT,
  referrer      TEXT,
  device        TEXT,
  browser       TEXT,
  os            TEXT,
  user_agent    TEXT,
  visitor_hash  TEXT         -- sha256(ip + user-agent), for unique/returning counting
);

CREATE INDEX IF NOT EXISTS idx_visits_ts            ON visits (ts);
CREATE INDEX IF NOT EXISTS idx_visits_path          ON visits (path);
CREATE INDEX IF NOT EXISTS idx_visits_visitor_hash  ON visits (visitor_hash);
CREATE INDEX IF NOT EXISTS idx_visits_country       ON visits (country);
