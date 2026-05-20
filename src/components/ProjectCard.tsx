'use client';

import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import Tag from "./Tag";

interface ProjectCardProps {
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly accent: string;
  readonly label: string;
}

export default function ProjectCard({
  title,
  description,
  tags,
  accent,
  label,
}: ProjectCardProps) {
  return (
    <motion.article
      className="group overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/70 p-6 shadow-[0_40px_120px_-56px_rgba(15,23,42,0.75)] transition hover:-translate-y-2 hover:border-white/20"
      whileHover={{ y: -8, boxShadow: "0 48px 120px -40px rgba(15, 23, 42, 0.85)" }}
      transition={{ duration: 0.3 }}
    >
      <div className={`mb-6 flex items-center justify-between rounded-full bg-slate-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white ${accent}`} style={{ fontFamily: "Lexend, sans-serif" }}>
        <span>{label}</span>
        <FiArrowUpRight className="text-base opacity-80" />
      </div>

      <div className="space-y-5">
        <motion.div
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.4 }}
        >
          <div className="h-56 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.35),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.18),_transparent_32%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0),rgba(15,23,42,0.88))]" />
          <div className="absolute inset-x-0 bottom-4 px-4 text-left">
            <span className="inline-flex rounded-full bg-slate-950/80 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-slate-300 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.4)]" style={{ fontFamily: "Lexend, sans-serif" }}>
              Dashboard preview
            </span>
          </div>
        </motion.div>

        <div className="space-y-3">
          <h3 className="text-3xl font-semibold text-white"   style={{ fontFamily: "Lexend, sans-serif" }}>{title}</h3>
          <p className="max-w-xl text-sm leading-7 text-slate-300" style={{ fontFamily: "Lexend, sans-serif" }}>{description}</p>
        </div>
      </div>

      <motion.div
        className="mt-8 flex flex-wrap gap-3"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        {tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </motion.div>
    </motion.article>
  );
}
