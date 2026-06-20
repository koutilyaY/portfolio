import "server-only";
import { createHash } from "crypto";
import { headers } from "next/headers";
import { sql } from "@vercel/postgres";
import { parseUserAgent } from "./ua";

/**
 * Whether the database is configured. If not, analytics calls are no-ops so
 * local dev (without Postgres) still renders pages.
 */
function dbConfigured(): boolean {
  return Boolean(
    process.env.POSTGRES_URL ||
      process.env.POSTGRES_URL_NON_POOLING ||
      process.env.DATABASE_URL
  );
}

let tableEnsured = false;

/** Idempotently create the visits table on first use. */
async function ensureTable(): Promise<void> {
  if (tableEnsured) return;
  await sql`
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
      visitor_hash  TEXT
    );
  `;
  await sql`CREATE INDEX IF NOT EXISTS idx_visits_ts ON visits (ts);`;
  await sql`CREATE INDEX IF NOT EXISTS idx_visits_path ON visits (path);`;
  await sql`CREATE INDEX IF NOT EXISTS idx_visits_visitor_hash ON visits (visitor_hash);`;
  await sql`CREATE INDEX IF NOT EXISTS idx_visits_country ON visits (country);`;
  tableEnsured = true;
}

function firstHop(forwarded: string | null): string | null {
  if (!forwarded) return null;
  const first = forwarded.split(",")[0]?.trim();
  return first || null;
}

/**
 * Log a single page view server-side. Cookieless, no client involvement.
 * Fail-safe: any error here is swallowed so it can never break rendering.
 *
 * Geo headers (x-vercel-ip-*) only populate when deployed on Vercel; locally
 * they are absent and stored as NULL.
 */
export async function logVisit(path: string): Promise<void> {
  try {
    // Never log admin traffic.
    if (path.startsWith("/admin")) return;
    if (!dbConfigured()) return;

    const h = await headers();

    const ip = firstHop(h.get("x-forwarded-for")) || h.get("x-real-ip") || null;
    const userAgent = h.get("user-agent") || null;
    const country = h.get("x-vercel-ip-country") || null;
    const city = decodeMaybe(h.get("x-vercel-ip-city"));
    const region = h.get("x-vercel-ip-country-region") || null;
    const referrer = h.get("referer") || null;

    const { device, browser, os } = parseUserAgent(userAgent);

    const visitorHash = createHash("sha256")
      .update(`${ip ?? ""}::${userAgent ?? ""}`)
      .digest("hex");

    await ensureTable();

    await sql`
      INSERT INTO visits
        (path, country, city, region, ip, referrer, device, browser, os, user_agent, visitor_hash)
      VALUES
        (${path}, ${country}, ${city}, ${region}, ${ip}, ${referrer},
         ${device}, ${browser}, ${os}, ${userAgent}, ${visitorHash});
    `;
  } catch (err) {
    // Analytics must never break the page.
    if (process.env.NODE_ENV !== "production") {
      console.warn("[analytics] logVisit failed (non-fatal):", (err as Error).message);
    }
  }
}

// Vercel city headers are URL-encoded (e.g. "San%20Francisco").
function decodeMaybe(v: string | null): string | null {
  if (!v) return null;
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}
