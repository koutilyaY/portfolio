"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Avatar } from "./Avatar";
import { site } from "@/lib/site";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const } },
};

export function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-32 sm:pt-40 pb-20">
      <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-start gap-8">
        <motion.div variants={item} className="flex items-center gap-4">
          <Avatar size={68} />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-neon-cyan/90">
              {site.role}
            </p>
            <p className="text-sm text-white/50 mt-1">{site.cert}</p>
          </div>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
        >
          Hi, I&apos;m <span className="text-gradient">Koutilya</span>.
          <br />
          I build <span className="text-gradient">real-time</span> data systems.
        </motion.h1>

        <motion.p
          variants={item}
          className="max-w-2xl text-lg sm:text-xl text-white/70 leading-relaxed"
        >
          {site.tagline}
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#0a0a0f] transition-transform hover:-translate-y-0.5"
            style={{ background: "linear-gradient(110deg, var(--neon-magenta), var(--neon-cyan))" }}
          >
            <Mail size={16} /> Get in touch
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="gradient-border inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium glass hover:bg-white/5 transition-colors"
          >
            <GithubIcon size={16} /> GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="gradient-border inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium glass hover:bg-white/5 transition-colors"
          >
            <LinkedinIcon size={16} /> LinkedIn
          </a>
          <a
            href={site.resume}
            target="_blank"
            rel="noreferrer noopener"
            className="gradient-border inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium glass hover:bg-white/5 transition-colors"
          >
            <FileText size={16} /> Resume
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
