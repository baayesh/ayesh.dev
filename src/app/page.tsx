"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import Tag from "@/components/Tag";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import { useMouseGlow } from "@/hooks/useMouseGlow";
import { FiCode, FiLayers, FiTool, FiCloud, FiDatabase, FiLink, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaJava } from "react-icons/fa";
import {
  SiHtml5, SiJavascript, SiTypescript, SiPython,
  SiDart, SiReact, SiFlutter, SiSpringboot,
  SiMysql, SiPostgresql, SiMongodb,
  SiGit, SiSonar, SiRabbitmq,
} from "react-icons/si";

const skillSets = [
  {
    title: "Languages",
    icon: <FiCode />,
    items: [
      { label: "HTML / CSS", icon: <SiHtml5 /> },
      { label: "JavaScript", icon: <SiJavascript /> },
      { label: "TypeScript", icon: <SiTypescript /> },
      { label: "Java", icon: <FaJava /> },
      { label: "Dart", icon: <SiDart /> },
      { label: "Python", icon: <SiPython /> },
    ],
  },
  {
    title: "Frameworks",
    icon: <FiLayers />,
    items: [
      { label: "React Native", icon: <SiReact /> },
      { label: "Flutter", icon: <SiFlutter /> },
      { label: "Spring Boot", icon: <SiSpringboot /> },
    ],
  },
  {
    title: "Databases",
    icon: <FiDatabase />,
    items: [
      { label: "MySQL", icon: <SiMysql /> },
      { label: "PostgreSQL", icon: <SiPostgresql /> },
      { label: "MongoDB", icon: <SiMongodb /> },
    ],
  },
  {
    title: "Tools",
    icon: <FiTool />,
    items: [
      { label: "Azure", icon: <FiCloud /> },
      { label: "Git", icon: <SiGit /> },
      { label: "SonarQube", icon: <SiSonar /> },
      { label: "RabbitMQ", icon: <SiRabbitmq /> },
      { label: "Webhooks", icon: <FiLink /> },
    ],
  },
];

const projects = [
  {
    title: "Nexus Dashboard",
    description:
      "A real-time telemetry dashboard for microservices, handling over 1M events per second with sub-50ms latency.",
    tags: ["React", "Go", "Redis"],
    accent: "bg-slate-800/80 text-sky-200",
    label: "Realtime UI",
  },
  {
    title: "Vault Protocol",
    description:
      "Zero-knowledge proof authentication library designed for high-security fintech applications.",
    tags: ["Rust", "WebAssembly", "Cryptography"],
    accent: "bg-slate-800/80 text-cyan-200",
    label: "Security Stack",
  },
];

export default function Home() {
  const { glowRef, handleMouseMove } = useMouseGlow();

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Navbar />
      <div className="relative w-full" onMouseMove={handleMouseMove}>
        <div ref={glowRef} className="glow-effect absolute inset-0 pointer-events-none z-0" />
        <main className="mx-auto flex max-w-[1500px] flex-col gap-24 px-6 pb-24 pt-28 lg:px-12 relative z-10">
          <HeroSection />

          <motion.section
            id="about"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="px-6 lg:px-12 py-12"
          >
            <div className="w-full">
              <div className="grid gap-6 md:grid-cols-[1.9fr_1fr]">
                <div className="glass-panel rounded-[2rem] border border-primary/10 p-8 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)]">
                  <SectionHeading title="ABOUT ME" subtitle="Senior software architect" />
                  <p className="mt-6 max-w-2xl leading-8 text-on-surface-variant text-center" style={{ fontFamily: "var(--font-text)" }}>
                    With over 8 years of experience, I approach software as a craft. <span className="text-primary font-semibold">My philosophy centers on clean code,</span>
                    predictable state management, and system observability. I don&apos;t just write features; I architect systems
                    that grow.
                  </p>
                  <p className="mt-4 max-w-2xl leading-8 text-on-surface-variant text-center" style={{ fontFamily: "var(--font-text)" }}>
                    Based in the cloud but living in the terminal. I thrive on solving high-concurrency problems and optimizing
                    performance bottlenecks that others overlook.
                  </p>
                </div>

                <div className="grid gap-6">
                  <div className="glass-panel rounded-[2rem] border border-primary/10 p-8 text-center shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)]">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <span className="text-4xl">⚙️</span>
                    </div>
                    <div className="mt-6 text-5xl font-extrabold text-white"  style={{ fontFamily: "Lexend, sans-serif" }}>8+</div>
                    <p className="mt-2 text-sm uppercase tracking-[0.3em] text-on-surface-variant"   style={{ fontFamily: "Lexend, sans-serif" }}>Years of Experience</p>
                  </div>
                  <div className="glass-panel rounded-[2rem] border border-primary/10 p-8 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)]">
                    <p className="text-sm uppercase tracking-[0.3em] text-on-surface-variant text-center" style={{ fontFamily: "Lexend, sans-serif" }}>Technical mindset</p>
                    <p className="mt-6 leading-8 text-on-surface-variant text-center" style={{ fontFamily: "var(--font-text)" }}>
                      Reliable architecture, modern deployment practices, and a disciplined delivery process that keeps product
                      velocity high.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="skills"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="px-6 lg:px-12 py-12"
          >
            <div className="mx-auto max-w-[1500px] space-y-10">
              <SectionHeading title="TECHNICAL ARSANAL" subtitle="Core capabilities" />
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {skillSets.map((group) => (
                  <div
                    key={group.title}
                    className="glass-panel rounded-[2rem] border border-primary/10 p-6 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)]"
                  >
                    <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-on-surface-variant"   style={{ fontFamily: "Lexend, sans-serif" }}>
                      <span className="text-base text-primary/70">{group.icon}</span>
                      {group.title}
                    </h3>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {group.items.map((item) => (
                        <Tag key={item.label} label={item.label} icon={item.icon} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          <motion.section
            id="projects"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="px-6 lg:px-12 py-12"
          >
            <div className="mx-auto max-w-[1200px] space-y-10">
              <SectionHeading title="SELECTED WORKS" subtitle="Featured projects" />
              <p className="mx-auto max-w-2xl text-center text-sm leading-7 text-slate-400"   style={{ fontFamily: "Lexend, sans-serif" }}>
                Modern digital products that blend polished interaction design with resilient backend architecture and enterprise-grade scale.
              </p>
              <div className="grid gap-8 xl:grid-cols-2">
                {projects.map((project) => (
                  <ProjectCard key={project.title} {...project} />
                ))}
              </div>
            </div>
          </motion.section>

          <motion.section
            id="contact"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="px-6 lg:px-12 py-12"
          >
            <div className="mx-auto max-w-[1200px]">
              <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="glass-panel rounded-[2rem] border border-primary/10 p-8 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)]">
                  <SectionHeading title="Get in Touch" subtitle="Let&apos;s build something strong" />
                  <p className="mt-6 max-w-xl leading-8 text-on-surface-variant text-center"   style={{ fontFamily: "Lexend, sans-serif" }}>
                    Have a project that requires a high-performance architectural touch? Or just want to talk about Rust vs
                    Go? My inbox is always open.
                  </p>
                  <div className="mt-8 space-y-4 text-sm text-on-surface-variant text-center" style={{ fontFamily: "Lexend, sans-serif" }}>
                    <div className="flex items-center justify-center gap-2">
                      <FiMail className="text-base text-primary" />
                      <span>ayeshbamunuarachchi@gmail.com</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <FiMapPin className="text-base text-primary" />
                      <span>Colombo, Sri Lanka</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <FiPhone className="text-base text-primary" />
                      <span>071 9885 172</span>
                    </div>
                  </div>
                </div>

                <div className="glass-panel rounded-[2rem] border border-primary/10 p-8 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)]">
                  <form className="space-y-6">
                    <label className="block text-sm font-semibold text-on-surface"   style={{ fontFamily: "Lexend, sans-serif" }}>
                      Name
                      <input
                        className="mt-3 w-full rounded-full border border-primary/20 bg-surface-container-lowest px-6 py-3 text-on-surface outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                        type="text"
                        placeholder="John Doe"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-on-surface"  style={{ fontFamily: "Lexend, sans-serif" }}>
                      Email
                      <input
                        className="mt-3 w-full rounded-full border border-primary/20 bg-surface-container-lowest px-6 py-3 text-on-surface outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                        type="email"
                        placeholder="john@example.com"
                      />
                    </label>
                    <label className="block text-sm font-semibold text-on-surface"  style={{ fontFamily: "Lexend, sans-serif" }}>
                      Message
                      <textarea
                        className="mt-3 w-full rounded-[1.5rem] border border-primary/20 bg-surface-container-lowest px-6 py-4 text-on-surface outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                        placeholder="Your message here..."
                        rows={4}
                      />
                    </label>
                    <button
                      type="button"
                      className="w-full rounded-full bg-primary py-4 text-sm font-semibold text-on-primary transition hover:bg-primary/90"
                      style={{ fontFamily: "Lexend, sans-serif" }}
                    >
                      Send Transmission
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </motion.section>
        </main>
      </div>
      <Footer />
    </div>
  );
}
