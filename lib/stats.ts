import "server-only";
import { sql } from "@vercel/postgres";

export type Totals = { totalViews: number; uniqueVisitors: number; views7d: number; views30d: number };
export type DayBucket = { day: string; count: number };
export type LabelCount = { label: string; count: number };
export type RecentVisit = {
  ts: string;
  path: string;
  country: string | null;
  city: string | null;
  device: string | null;
  browser: string | null;
  os: string | null;
  referrer: string | null;
  ip: string | null;
};

export type Dashboard = {
  available: boolean;
  totals: Totals;
  daily: DayBucket[];
  countries: LabelCount[];
  cities: LabelCount[];
  devices: LabelCount[];
  browsers: LabelCount[];
  oses: LabelCount[];
  referrers: LabelCount[];
  projects: LabelCount[];
  recent: RecentVisit[];
};

function emptyDashboard(): Dashboard {
  return {
    available: false,
    totals: { totalViews: 0, uniqueVisitors: 0, views7d: 0, views30d: 0 },
    daily: [],
    countries: [],
    cities: [],
    devices: [],
    browsers: [],
    oses: [],
    referrers: [],
    projects: [],
    recent: [],
  };
}

function num(v: unknown): number {
  return typeof v === "number" ? v : Number(v ?? 0) || 0;
}

export async function getDashboard(): Promise<Dashboard> {
  if (!(process.env.POSTGRES_URL || process.env.POSTGRES_URL_NON_POOLING || process.env.DATABASE_URL)) {
    return emptyDashboard();
  }

  try {
    const [totalsRes, dailyRes, countriesRes, citiesRes, devicesRes, browsersRes, osesRes, referrersRes, projectsRes, recentRes] =
      await Promise.all([
        sql`
          SELECT
            COUNT(*)::int AS total_views,
            COUNT(DISTINCT visitor_hash)::int AS unique_visitors,
            COUNT(*) FILTER (WHERE ts >= now() - interval '7 days')::int  AS views_7d,
            COUNT(*) FILTER (WHERE ts >= now() - interval '30 days')::int AS views_30d
          FROM visits;
        `,
        sql`
          SELECT to_char(date_trunc('day', ts), 'YYYY-MM-DD') AS day, COUNT(*)::int AS count
          FROM visits
          WHERE ts >= now() - interval '29 days'
          GROUP BY 1 ORDER BY 1 ASC;
        `,
        sql`
          SELECT COALESCE(country, 'Unknown') AS label, COUNT(*)::int AS count
          FROM visits GROUP BY 1 ORDER BY count DESC LIMIT 8;
        `,
        sql`
          SELECT COALESCE(NULLIF(city, ''), 'Unknown') AS label, COUNT(*)::int AS count
          FROM visits GROUP BY 1 ORDER BY count DESC LIMIT 8;
        `,
        sql`
          SELECT COALESCE(device, 'Unknown') AS label, COUNT(*)::int AS count
          FROM visits GROUP BY 1 ORDER BY count DESC;
        `,
        sql`
          SELECT COALESCE(browser, 'Unknown') AS label, COUNT(*)::int AS count
          FROM visits GROUP BY 1 ORDER BY count DESC LIMIT 8;
        `,
        sql`
          SELECT COALESCE(os, 'Unknown') AS label, COUNT(*)::int AS count
          FROM visits GROUP BY 1 ORDER BY count DESC LIMIT 8;
        `,
        sql`
          SELECT COALESCE(NULLIF(referrer, ''), 'Direct') AS label, COUNT(*)::int AS count
          FROM visits GROUP BY 1 ORDER BY count DESC LIMIT 8;
        `,
        sql`
          SELECT path AS label, COUNT(*)::int AS count
          FROM visits
          WHERE path LIKE '/projects/%'
          GROUP BY 1 ORDER BY count DESC LIMIT 8;
        `,
        sql`
          SELECT to_char(ts, 'YYYY-MM-DD HH24:MI') AS ts, path, country, city, device, browser, os, referrer, ip
          FROM visits ORDER BY ts DESC LIMIT 30;
        `,
      ]);

    const t = totalsRes.rows[0] ?? {};

    return {
      available: true,
      totals: {
        totalViews: num(t.total_views),
        uniqueVisitors: num(t.unique_visitors),
        views7d: num(t.views_7d),
        views30d: num(t.views_30d),
      },
      daily: dailyRes.rows.map((r) => ({ day: String(r.day), count: num(r.count) })),
      countries: dailyToLabel(countriesRes.rows),
      cities: dailyToLabel(citiesRes.rows),
      devices: dailyToLabel(devicesRes.rows),
      browsers: dailyToLabel(browsersRes.rows),
      oses: dailyToLabel(osesRes.rows),
      referrers: dailyToLabel(referrersRes.rows),
      projects: dailyToLabel(projectsRes.rows),
      recent: recentRes.rows.map((r) => ({
        ts: String(r.ts),
        path: String(r.path),
        country: r.country ?? null,
        city: r.city ?? null,
        device: r.device ?? null,
        browser: r.browser ?? null,
        os: r.os ?? null,
        referrer: r.referrer ?? null,
        ip: r.ip ?? null,
      })),
    };
  } catch {
    // Table may not exist yet (no visits logged). Return empty dashboard.
    return emptyDashboard();
  }
}

function dailyToLabel(rows: Record<string, unknown>[]): LabelCount[] {
  return rows.map((r) => ({ label: String(r.label), count: num(r.count) }));
}
