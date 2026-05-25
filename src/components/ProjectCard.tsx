'use client';

import { motion } from 'framer-motion';
import Image, { type StaticImageData } from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import Tag from "./Tag";

interface ProjectCardProps {
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly accent: string;
  readonly label: string;
  readonly link?: string;
  readonly screenshots?: readonly StaticImageData[];
  readonly previewLabel?: string;
}

const screenshotBase = [
  { rotate: -5, y: 14, scale: 0.92, zIndex: 5 },
  { rotate: 0,  y: -8, scale: 1.04, zIndex: 10 },
  { rotate: 5,  y: 14, scale: 0.92, zIndex: 5 },
];

export default function ProjectCard({
  title,
  description,
  tags,
  accent,
  label,
  link,
  screenshots,
  previewLabel = "App preview",
}: ProjectCardProps) {
  return (
    <motion.article
      className="group rounded-[2.5rem] border border-white/10 bg-slate-950/70 p-6 shadow-[0_40px_120px_-56px_rgba(15,23,42,0.75)]"
      whileHover={{ y: -8, boxShadow: "0 48px 120px -40px rgba(15, 23, 42, 0.85)" }}
      transition={{ duration: 0.3 }}
    >
      {link ? (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className={`mb-6 flex items-center justify-between rounded-full bg-slate-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white transition hover:opacity-80 ${accent}`}
          style={{ fontFamily: "Lexend, sans-serif" }}
        >
          <span>{label}</span>
          <FiArrowUpRight className="text-base opacity-80" />
        </a>
      ) : (
        <div
          className={`mb-6 flex items-center justify-between rounded-full bg-slate-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white ${accent}`}
          style={{ fontFamily: "Lexend, sans-serif" }}
        >
          <span>{label}</span>
          <FiArrowUpRight className="text-base opacity-80" />
        </div>
      )}

      <div className="space-y-5">
        <div className="relative rounded-[2rem] border border-white/10 bg-slate-950/90">
          {screenshots && screenshots.length > 0 ? (
            <div className="relative h-64 flex items-end justify-center gap-2 px-6 pb-4 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.18),_transparent_60%)]">
              {screenshots.slice(0, 3).map((img, i) => (
                <motion.div
                  key={i}
                  className="relative flex-shrink-0 cursor-zoom-in"
                  animate={screenshotBase[i]}
                  whileHover={{ rotate: 0, y: -28, scale: 1.85, zIndex: 50 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  style={{ filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.6))" }}
                >
                  <Image
                    src={img}
                    alt={`${title} screen ${i + 1}`}
                    className="h-52 w-auto object-contain"
                    style={{ maxWidth: "120px" }}
                  />
                </motion.div>
              ))}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(2,6,23,0.75))]" />
            </div>
          ) : (
            <>
              <div className="h-56 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.35),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.18),_transparent_32%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0),rgba(15,23,42,0.88))]" />
            </>
          )}
          <div className="pointer-events-none absolute inset-x-0 top-4 px-4 text-left">
            <span
              className="inline-flex rounded-full bg-slate-950/80 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-slate-300"
              style={{ fontFamily: "Lexend, sans-serif" }}
            >
              {previewLabel}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-3xl font-semibold text-white" style={{ fontFamily: "Lexend, sans-serif" }}>{title}</h3>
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
