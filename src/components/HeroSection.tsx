'use client';

import { motion } from 'framer-motion';
import Button from "./Button";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative  overflow-hidden px-6 py-16 lg:px-12"
    >
      <motion.div
        className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-10 text-center lg:text-left"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div
          variants={item}
          className="group inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-code tracking-[0.22em] text-slate-300 shadow-[0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-xl transition hover:border-primary/30"
          style={{ fontFamily: "var(--font-code), ui-monospace, SFMono-Regular, monospace" }}
          whileHover={{ scale: 1.05, borderColor: "rgba(99, 102, 241, 0.3)" }}
        >
          <span className="text-primary">const</span>
          <span className="mx-2">greeting</span>
          =
          <span className="text-secondary">"Hello World"</span>;
        </motion.div>

        <div className="max-w-3xl space-y-6"   style={{ fontFamily: "Lexend, sans-serif" }}>
          <motion.h1
            variants={item}
            className="font-headline text-4xl font-extrabold tracking-[-0.03em] text-white text-center sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Architecting <span className="text-primary">Performant</span> solutions for the web.
          </motion.h1>
          <motion.p
            variants={item}
            className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg text-center"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            I am a senior software engineer specializing in building scalable distributed systems and high-fidelity user interfaces. I bridge the gap between complex backend logic and pixel-perfect frontends.
          </motion.p>
        </div>

        <motion.div
          variants={item}
          className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
        >
          <Button href="#projects" variant="primary" className="px-8 py-4 text-base"   style={{ fontFamily: "var(--font-text)" }}>
            View Projects
          </Button>
          <Button href="#contact" variant="secondary" className="px-8 py-4 text-base"   style={{ fontFamily: "Lexend, sans-serif" }}>
            Let&apos;s Talk
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
