# Koutilya Yenumula — Portfolio + Private Analytics

A production-grade developer portfolio with a **cookieless, server-side visitor-analytics
dashboard** that only the owner can see. Dark cyberpunk-neon theme, built with the Next.js
App Router.

- **Public site** — landing page (hero, about, skills, experience, projects) and per-project
  detail pages, statically described from typed data in `lib/projects.ts`.
- **Private analytics** — every public page view is logged server-side (no cookies, no
  consent banner, invisible to visitors) into Postgres. `/admin` is a password-gated
  dashboard showing totals, unique visitors, trends, geo/device/browser/OS breakdowns,
  referrers, most-viewed projects, and a recent-visits table.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · framer-motion · lucide-react ·
`@vercel/postgres` (Vercel Postgres / Neon).

## How the analytics work

- `lib/analytics.ts` exposes `logVisit(path)`, called from server components
  (`app/page.tsx`, `app/projects/[slug]/page.tsx`). It reads request headers via
  `next/headers` — **no client JS, no cookies**.
- Captured per view: timestamp, path, country / city / region (`x-vercel-ip-*`), IP
  (`x-forwarded-for` first hop), referrer, and a parsed device / browser / OS
  (`lib/ua.ts`, dependency-free). A `visitor_hash = sha256(ip + user-agent)` enables
  unique / returning counting without identifying anyone.
- Writes go to a `visits` table (`sql/schema.sql`). The table is also created idempotently
  on first insert (`CREATE TABLE IF NOT EXISTS`).
- Logging is **fail-safe** — wrapped in try/catch, so analytics errors never break a page.
- `/admin*` paths are **never** logged.
- Geo headers (`x-vercel-ip-*`) only populate **on Vercel**. Locally they're empty and
  stored as `NULL` — handled gracefully.

## Local development

```bash
npm install
cp .env.example .env.local      # then fill in values
npm run dev                     # http://localhost:3000
```

Minimum env to exercise the admin login locally:

```bash
ADMIN_PASSWORD=your-password
ADMIN_SESSION_SECRET=$(openssl rand -hex 32)
```

Without `POSTGRES_URL`, the site runs fine — analytics logging is simply a no-op and the
dashboard shows an empty state. To see real data locally, point `POSTGRES_URL` at any
Postgres (e.g. a Neon dev branch) and run `sql/schema.sql`.

## Admin

- Visit `/admin`. Enter `ADMIN_PASSWORD`.
- On success, a **signed, httpOnly** session cookie (HMAC of a constant using
  `ADMIN_SESSION_SECRET`) is set. Wrong / missing password shows the login page.
- The dashboard is a server component reading aggregates from Postgres. Use **Logout** to
  clear the session.

## Deploy to Vercel (step by step)

1. **Create a GitHub repo and push.**
   ```bash
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. **Import to Vercel.** Vercel dashboard → *Add New… → Project* → import the repo.
   Framework auto-detects as Next.js; keep defaults.
3. **Add a Postgres store.** Project → *Storage* → *Create Database* → **Postgres**
   (Neon). Connect it to the project. Vercel injects `POSTGRES_URL` and friends into all
   environments automatically.
4. **Create the table.** Open the store's **Query** tab in the Vercel dashboard and run the
   contents of [`sql/schema.sql`](./sql/schema.sql). *(Optional: it's also created on the
   first logged visit, so you can skip this and just open the site once.)*
5. **Set admin env vars.** Project → *Settings → Environment Variables*:
   - `ADMIN_PASSWORD` — your login password.
   - `ADMIN_SESSION_SECRET` — output of `openssl rand -hex 32`.
6. **Deploy.** Trigger a deploy (push, or *Deployments → Redeploy*). Visit the site to log a
   view, then open `/admin` and log in.

## Project structure

```
app/
  layout.tsx               root layout, fonts, background, metadata
  page.tsx                 landing (hero, about, projects) + logVisit
  not-found.tsx            404
  projects/[slug]/page.tsx project detail, static params + logVisit
  admin/
    page.tsx               auth gate -> login or dashboard
    LoginForm.tsx          client login form (server action)
    Dashboard.tsx          analytics UI (server component)
    actions.ts             login / logout server actions
components/                Nav, Hero, About, Projects, ProjectCard, Footer, Avatar, Reveal
lib/
  projects.ts              typed project data
  site.ts                  personal data + skills
  analytics.ts             logVisit() + ensureTable()
  stats.ts                 dashboard aggregation queries
  ua.ts                    dependency-free user-agent parser
  auth.ts                  HMAC session sign/verify, password check
sql/schema.sql             visits table DDL
middleware.ts              no-cache / noindex for /admin
```

## Customization notes

- Replace the avatar: drop `public/avatar.png` and swap the placeholder in
  `components/Avatar.tsx` (`// TODO: replace with headshot`).
- Update the resume link in `lib/site.ts` (`resume`, currently a placeholder).
- Two project live-demo links are placeholders (`datashield`, `creatorpulse`) — search for
  `// TODO` in `lib/projects.ts`.
