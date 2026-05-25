"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import Tag from "@/components/Tag";
import ProjectCard from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { useMouseGlow } from "@/hooks/useMouseGlow";
import { FiCode, FiLayers, FiTool, FiCloud, FiDatabase, FiLink, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import expBg from "@/assets/img-1.jpg";
import episodesScreen1 from "@/assets/episodes/1.png";
import episodesScreen2 from "@/assets/episodes/2.png";
import episodesScreen3 from "@/assets/episodes/3.png";
import lawrenceScreen1 from "./assets/lawrence/1.png";
import lawrenceScreen2 from "./assets/lawrence/2.png";
import lawrenceScreen3 from "./assets/lawrence/3.png";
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
    title: "Episodes",
    description:
      "A structured learning platform for students to engage with daily academic content — lecture videos, course overviews, problem sets, lab sessions, and tutorials — all organised by subject and professor.",
    tags: ["React Native", "TypeScript", "Mobile"],
    accent: "bg-violet-950/80 text-violet-200",
    label: "Mobile App",
    screenshots: [episodesScreen1, episodesScreen2, episodesScreen3],
    previewLabel: "App screens",
  },
  {
    title: "St. Lawrence's Convent",
    description:
      "A full institutional website for St. Lawrence's Convent, Colombo 6 — covering news, events, student life, administration, and community resources, built on a custom WordPress theme.",
    tags: ["WordPress", "PHP", "MySQL"],
    accent: "bg-red-950/80 text-red-200",
    label: "Web Platform",
    link: "https://stlawrences.lk/",
    screenshots: [lawrenceScreen2,lawrenceScreen1, lawrenceScreen3],
    previewLabel: "Site screens",
  },
];

export default function Home() {
  const { glowRef, handleMouseMove } = useMouseGlow();

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Navbar />
      <div className="relative w-full" onMouseMove={handleMouseMove}>
        <div ref={glowRef} className="glow-effect absolute inset-0 pointer-events-none z-0" />
        <main className="mx-auto flex max-w-[1500px] flex-col gap-12 px-4 pb-16 pt-24 sm:gap-16 sm:px-6 sm:pb-24 sm:pt-28 lg:gap-24 lg:px-12 relative z-10">
          <HeroSection />

          <motion.section
            id="about"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="py-6 sm:py-10"
          >
            <div className="w-full">
              <div className="grid gap-4 sm:gap-6 md:grid-cols-[1.9fr_1fr]">
                <div className="glass-panel rounded-[2rem] border border-primary/30 p-5 sm:p-8 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)]">
                  <SectionHeading title="ABOUT ME" subtitle="Senior software architect" />
                  <p className="mt-6 max-w-2xl mx-auto leading-8 text-on-surface-variant text-center" style={{ fontFamily: "var(--font-text)" }}>
                    With over 4 years of experience, I approach software as a craft. <span className="text-primary font-semibold">My philosophy centers on clean code,</span>
                    predictable state management, and system observability. I don&apos;t just write features; I architect systems
                    that grow.
                  </p>
                  <p className="mt-4 max-w-2xl mx-auto leading-8 text-on-surface-variant text-center" style={{ fontFamily: "var(--font-text)" }}>
                    Based in the cloud but living in the terminal. I thrive on solving high-concurrency problems and optimizing
                    performance bottlenecks that others overlook.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-1 md:gap-6">
                  <div
                    className="relative rounded-[1.5rem] sm:rounded-[2rem] border border-primary/30 overflow-hidden text-center shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)] flex flex-col items-center justify-center min-h-[160px] sm:min-h-[200px]"
                    style={{ backgroundImage: `url(${expBg.src})`, backgroundSize: "cover", backgroundPosition: "center" }}
                  >
                    <div className="absolute inset-0 bg-black/55" />
                    <div className="relative z-10 p-4 sm:p-8">
                      <div className="text-5xl font-extrabold text-white" style={{ fontFamily: "Lexend, sans-serif" }}>4+</div>
                      <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-200" style={{ fontFamily: "Lexend, sans-serif" }}>Years of Experience</p>
                    </div>
                  </div>
                  <div className="glass-panel rounded-[1.5rem] sm:rounded-[2rem] border border-primary/30 p-4 sm:p-8 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)]">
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
            className="py-6 sm:py-10"
          >
            <div className="mx-auto max-w-[1500px] space-y-10">
              <SectionHeading title="TECHNICAL ARSENAL" subtitle="Core capabilities" />
              <div className="grid grid-cols-2 gap-4 md:grid-cols-2 lg:grid-cols-4 sm:gap-6">
                {skillSets.map((group) => (
                  <div
                    key={group.title}
                    className="glass-panel rounded-[1.5rem] sm:rounded-[2rem] border border-primary/10 p-4 sm:p-6 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)]"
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
            className="py-6 sm:py-10"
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
            className="py-6 sm:py-10"
          >
            <div className="mx-auto max-w-[1200px]">
              <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="glass-panel rounded-[2rem] border border-primary/10 p-5 sm:p-8 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)]">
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

                <div className="glass-panel rounded-[2rem] border border-primary/10 p-5 sm:p-8 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.7)]">
                  <ContactForm />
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
