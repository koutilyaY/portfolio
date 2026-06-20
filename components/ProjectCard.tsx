"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="gradient-border glass relative flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.05]"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
          <ArrowUpRight
            size={18}
            className="shrink-0 text-white/40 transition-all group-hover:text-neon-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>

        {project.flagship && (
          <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-full border border-neon-magenta/40 bg-neon-magenta/10 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-neon-magenta">
            <Sparkles size={11} /> Flagship
          </span>
        )}

        <p className="mt-3 text-sm leading-relaxed text-white/60">{project.tagline}</p>

        <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-white/55"
            >
              {t}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="rounded-md px-2 py-0.5 font-mono text-[11px] text-white/35">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        {project.demo && !project.demoTodo && (
          <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-mono text-neon-cyan/80">
            <ExternalLink size={12} /> Live demo
          </span>
        )}
      </Link>
    </motion.article>
  );
}
