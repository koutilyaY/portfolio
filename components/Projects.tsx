import { Reveal } from "./Reveal";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/lib/projects";

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 sm:px-8 py-20 scroll-mt-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan/80">02 — Projects</p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
          Systems I&apos;ve designed and built.
        </h2>
        <p className="mt-3 max-w-2xl text-white/60">
          Real-time platforms, multi-agent intelligence, and data-quality systems — built end to end.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
