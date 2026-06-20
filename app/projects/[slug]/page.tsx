import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { projects, getProject } from "@/lib/projects";
import { logVisit } from "@/lib/analytics";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  await logVisit(`/projects/${slug}`);

  const hasLiveDemo = Boolean(project.demo && !project.demoTodo);

  return (
    <>
      <Nav />
      <main className="flex-1 mx-auto w-full max-w-4xl px-5 sm:px-8 pt-28 sm:pt-32 pb-20">
        <Reveal>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> All projects
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8">
            {project.flagship && (
              <span className="inline-flex items-center gap-1 rounded-full border border-neon-magenta/40 bg-neon-magenta/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-neon-magenta">
                <Sparkles size={12} /> Flagship project
              </span>
            )}
            <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">{project.title}</h1>
            <p className="mt-4 text-lg text-white/70 leading-relaxed">{project.tagline}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer noopener"
              className="gradient-border inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm hover:bg-white/5 transition-colors"
            >
              <GithubIcon size={16} /> Repository
            </a>
            {hasLiveDemo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#0a0a0f] transition-transform hover:-translate-y-0.5"
                style={{ background: "linear-gradient(110deg, var(--neon-magenta), var(--neon-cyan))" }}
              >
                <ExternalLink size={16} /> Live demo
              </a>
            )}
            {project.demoTodo && (
              <span className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm text-white/40">
                <ExternalLink size={16} /> Live demo coming soon
              </span>
            )}
          </div>
        </Reveal>

        <div className="mt-12 space-y-10">
          <Section title="Problem" body={project.problem} delay={0.05} />
          <Section title="Solution" body={project.solution} delay={0.1} />
          <Section title="Architecture" body={project.architecture} delay={0.15} />

          <Reveal delay={0.2}>
            <section>
              <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan/80">Tech stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </main>
    </>
  );
}

function Section({ title, body, delay }: { title: string; body: string; delay: number }) {
  return (
    <Reveal delay={delay}>
      <section className="glass gradient-border rounded-2xl p-6 sm:p-8">
        <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan/80">{title}</h2>
        <p className="mt-3 text-white/75 leading-relaxed">{body}</p>
      </section>
    </Reveal>
  );
}
