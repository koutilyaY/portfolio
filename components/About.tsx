import { GraduationCap, Briefcase, Award } from "lucide-react";
import { Reveal } from "./Reveal";
import { site, skills } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 sm:px-8 py-20 scroll-mt-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan/80">01 — About</p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
          Engineering data that moves at the speed of the business.
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal delay={0.05}>
          <div className="space-y-5 text-white/70 leading-relaxed">
            <p>
              I&apos;m a Data &amp; AI Engineer focused on the systems that sit between raw events and
              real decisions: change-data-capture pipelines, streaming transforms, open lakehouses,
              and the ML and retrieval layers that ride on top of them.
            </p>
            <p>
              Over {site.experience.years} in enterprise data engineering at {site.experience.company}, I&apos;ve
              built and operated production data platforms. I&apos;m now finishing an {site.education.degree} at the
              {" "}{site.education.school}, deepening the systems and ML foundations behind the
              architectures I ship.
            </p>
            <p>
              The work below is hands-on: event-driven lakehouses, multi-agent intelligence
              platforms, real-time fraud and observability systems — built end to end, from ingestion
              to serving.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <InfoCard icon={<Briefcase size={16} />} label="Experience">
              {site.experience.years} · {site.experience.company}
            </InfoCard>
            <InfoCard icon={<GraduationCap size={16} />} label="Education">
              {site.education.degree}, {site.education.school} ({site.education.when})
            </InfoCard>
            <InfoCard icon={<Award size={16} />} label="Certification">
              {site.cert}
            </InfoCard>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass gradient-border rounded-2xl p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">Skills</h3>
            <div className="mt-5 space-y-5">
              {skills.map((s) => (
                <div key={s.group}>
                  <p className="text-xs font-medium text-neon-cyan/80">{s.group}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {s.items.map((i) => (
                      <span
                        key={i}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-white/65"
                      >
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center gap-2 text-neon-magenta">
        {icon}
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">{label}</span>
      </div>
      <p className="mt-2 text-sm text-white/75 leading-snug">{children}</p>
    </div>
  );
}
