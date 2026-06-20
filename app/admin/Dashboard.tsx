import { logout } from "./actions";
import type { Dashboard as DashboardData, LabelCount } from "@/lib/stats";
import {
  Activity,
  Users,
  CalendarDays,
  CalendarRange,
  LogOut,
  Globe,
  MapPin,
  Monitor,
  Compass,
  Cpu,
  Link2,
  FolderGit2,
} from "lucide-react";

export function Dashboard({ data }: { data: DashboardData }) {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Analytics <span className="text-gradient">Dashboard</span>
          </h1>
          <p className="mt-1 text-sm text-white/45">
            Private · cookieless · server-side. Only you see this.
          </p>
        </div>
        <form action={logout}>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white/70 hover:bg-white/10 transition-colors"
          >
            <LogOut size={15} /> Logout
          </button>
        </form>
      </div>

      {!data.available && (
        <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200/90">
          No data yet. Either the database isn&apos;t configured (set <code className="font-mono">POSTGRES_URL</code>)
          or no visits have been logged. Geo fields only populate on Vercel.
        </div>
      )}

      {/* Stat cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={<Activity size={16} />} label="Total views" value={data.totals.totalViews} />
        <Stat icon={<Users size={16} />} label="Unique visitors" value={data.totals.uniqueVisitors} />
        <Stat icon={<CalendarDays size={16} />} label="Views · last 7d" value={data.totals.views7d} />
        <Stat icon={<CalendarRange size={16} />} label="Views · last 30d" value={data.totals.views30d} />
      </div>

      {/* Daily bars */}
      <div className="mt-6 glass rounded-2xl p-6">
        <h2 className="text-sm font-semibold text-white/80">Views · last 30 days</h2>
        <DailyBars data={data.daily} />
      </div>

      {/* Breakdown grid */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <BreakdownCard title="Top countries" icon={<Globe size={15} />} rows={data.countries} />
        <BreakdownCard title="Top cities" icon={<MapPin size={15} />} rows={data.cities} />
        <BreakdownCard title="Devices" icon={<Monitor size={15} />} rows={data.devices} />
        <BreakdownCard title="Browsers" icon={<Compass size={15} />} rows={data.browsers} />
        <BreakdownCard title="Operating systems" icon={<Cpu size={15} />} rows={data.oses} />
        <BreakdownCard title="Top referrers" icon={<Link2 size={15} />} rows={data.referrers} truncate />
      </div>

      {/* Most-viewed projects */}
      <div className="mt-6 glass rounded-2xl p-6">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-white/80">
          <FolderGit2 size={15} className="text-neon-cyan" /> Most-viewed projects
        </h2>
        {data.projects.length === 0 ? (
          <p className="mt-3 text-sm text-white/40">No project views yet.</p>
        ) : (
          <Bars rows={data.projects.map((p) => ({ ...p, label: p.label.replace("/projects/", "") }))} />
        )}
      </div>

      {/* Recent visits */}
      <div className="mt-6 glass rounded-2xl p-6 overflow-hidden">
        <h2 className="text-sm font-semibold text-white/80">Recent visits</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-white/40 font-mono uppercase tracking-wider">
                <Th>Time</Th>
                <Th>Location</Th>
                <Th>Device</Th>
                <Th>Browser</Th>
                <Th>Referrer</Th>
                <Th>Path</Th>
                <Th>IP</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {data.recent.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-white/40">
                    No visits recorded yet.
                  </td>
                </tr>
              ) : (
                data.recent.map((v, i) => (
                  <tr key={i} className="text-white/70 hover:bg-white/[0.03]">
                    <Td className="font-mono whitespace-nowrap">{v.ts}</Td>
                    <Td className="whitespace-nowrap">
                      {[v.city, v.country].filter(Boolean).join(", ") || "—"}
                    </Td>
                    <Td>{v.device || "—"}</Td>
                    <Td>{v.browser || "—"}</Td>
                    <Td className="max-w-[180px] truncate" title={v.referrer ?? ""}>
                      {shortRef(v.referrer)}
                    </Td>
                    <Td className="font-mono text-neon-cyan/80">{v.path}</Td>
                    <Td className="font-mono text-white/40">{v.ip || "—"}</Td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="glass gradient-border rounded-2xl p-5">
      <div className="flex items-center gap-2 text-neon-cyan">
        {icon}
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">{label}</span>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight">{value.toLocaleString()}</p>
    </div>
  );
}

function DailyBars({ data }: { data: { day: string; count: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  if (data.length === 0) {
    return <p className="mt-4 text-sm text-white/40">No data in range.</p>;
  }
  return (
    <div className="mt-5 flex items-end gap-1 h-32">
      {data.map((d) => (
        <div key={d.day} className="group relative flex-1 flex flex-col justify-end" title={`${d.day}: ${d.count}`}>
          <div
            className="w-full rounded-t-sm transition-all group-hover:opacity-100"
            style={{
              height: `${Math.max(2, (d.count / max) * 100)}%`,
              background: "linear-gradient(var(--neon-magenta), var(--neon-purple))",
              opacity: 0.8,
            }}
          />
        </div>
      ))}
    </div>
  );
}

function BreakdownCard({
  title,
  icon,
  rows,
  truncate,
}: {
  title: string;
  icon: React.ReactNode;
  rows: LabelCount[];
  truncate?: boolean;
}) {
  return (
    <div className="glass rounded-2xl p-6">
      <h2 className="flex items-center gap-2 text-sm font-semibold text-white/80">
        <span className="text-neon-cyan">{icon}</span> {title}
      </h2>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-white/40">No data yet.</p>
      ) : (
        <Bars rows={rows} truncate={truncate} />
      )}
    </div>
  );
}

function Bars({ rows, truncate }: { rows: LabelCount[]; truncate?: boolean }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <div className="mt-4 space-y-2.5">
      {rows.map((r) => (
        <div key={r.label}>
          <div className="flex items-center justify-between text-xs">
            <span className={`text-white/70 ${truncate ? "max-w-[70%] truncate" : ""}`} title={r.label}>
              {pretty(r.label, truncate)}
            </span>
            <span className="font-mono text-white/45">{r.count}</span>
          </div>
          <div className="mt-1 h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${(r.count / max) * 100}%`,
                background: "linear-gradient(90deg, var(--neon-purple), var(--neon-cyan))",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-3 py-2 font-medium">{children}</th>;
}
function Td({
  children,
  className = "",
  title,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
}) {
  return (
    <td className={`px-3 py-2.5 ${className}`} title={title}>
      {children}
    </td>
  );
}

function pretty(label: string, truncate?: boolean): string {
  if (truncate && label !== "Direct") {
    try {
      return new URL(label).hostname;
    } catch {
      return label;
    }
  }
  return label;
}

function shortRef(ref: string | null): string {
  if (!ref) return "Direct";
  try {
    return new URL(ref).hostname;
  } catch {
    return ref;
  }
}
