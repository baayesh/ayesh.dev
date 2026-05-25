'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import Button from "./Button";

const cyclingWords = ["Performant", "Scalable", "Resilient", "Reliable"];

function CyclingWord() {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState<number | undefined>(undefined);
  const ghostRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(i => (i + 1) % cyclingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useLayoutEffect(() => {
    if (ghostRef.current) {
      setWidth(ghostRef.current.offsetWidth);
    }
  }, [index]);

  return (
    <motion.span
      className="relative inline-block overflow-hidden align-bottom"
      animate={{ width: width ?? "auto" }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
      {/* ghost span used only for width measurement */}
      <span
        ref={ghostRef}
        aria-hidden
        className="pointer-events-none invisible absolute whitespace-nowrap"
      >
        {cyclingWords[index]}
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={cyclingWords[index]}
          className="text-primary inline-block whitespace-nowrap"
          initial={{ y: 32, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -32, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          {cyclingWords[index]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

function HoverWord({ children }: { children: React.ReactNode }) {
  return (
    <motion.span
      className="inline-block cursor-default"
      whileHover={{ y: -4, color: "#c7d2fe" }}
      transition={{ type: "spring", stiffness: 500, damping: 20 }}
    >
      {children}
    </motion.span>
  );
}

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
      className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-12"
    >
      <motion.div
        className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-8 text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div
          variants={item}
          className="group inline-flex whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-code tracking-[0.18em] text-slate-300 shadow-[0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-xl transition hover:border-primary/30 sm:px-5 sm:text-sm sm:tracking-[0.22em]"
          style={{ fontFamily: "var(--font-code), ui-monospace, SFMono-Regular, monospace" }}
          whileHover={{ scale: 1.05, borderColor: "rgba(99, 102, 241, 0.3)" }}
        >
          <span className="text-primary">const</span>
          <span className="mx-2">greeting</span>
          =
          <span className="text-secondary">&nbsp;&quot;Hello World&quot;</span>;
        </motion.div>

        <div className="mx-auto flex flex-col items-center max-w-3xl space-y-5" style={{ fontFamily: "Lexend, sans-serif" }}>
          <motion.h1
            variants={item}
            className="font-headline text-[2rem] font-extrabold tracking-[-0.03em] text-white text-center leading-tight sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            <span className="block"><HoverWord>Architecting</HoverWord>{" "}<CyclingWord /></span>
            <span className="block"><HoverWord>solutions</HoverWord>{" "}<HoverWord>for</HoverWord>{" "}<HoverWord>the</HoverWord>{" "}<HoverWord>web.</HoverWord></span>
          </motion.h1>
          <motion.p
            variants={item}
            className="max-w-xl px-2 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 sm:px-0"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            I am a senior software engineer specializing in building scalable distributed systems and high-fidelity user interfaces. I bridge the gap between complex backend logic and pixel-perfect frontends.
          </motion.p>
        </div>

        <motion.div
          variants={item}
          className="flex flex-row flex-wrap justify-center gap-3 sm:gap-4"
        >
          <Button href="#projects" variant="primary" className="px-6 py-3 text-sm sm:px-8 sm:py-4 sm:text-base" style={{ fontFamily: "var(--font-text)" }}>
            View Projects
          </Button>
          <Button href="#contact" variant="secondary" className="px-6 py-3 text-sm sm:px-8 sm:py-4 sm:text-base" style={{ fontFamily: "Lexend, sans-serif" }}>
            Let&apos;s Talk
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
