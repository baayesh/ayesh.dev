'use client';

import { useEffect, useState } from "react";
import { Lexend } from "next/font/google";
import { FiMenu, FiX } from "react-icons/fi";
import Button from "./Button";
import ResumeModal from "./ResumeModal";

const lexend = Lexend({ subsets: ["latin"], weight: ["900"], display: "swap" });

const navLinks = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]")) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveLink(`#${visibleEntries[0].target.id}`);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0.2, 0.4, 0.6, 0.8],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  const linkClass = (href: string) =>
    `relative transition ${
      activeLink === href
        ? "text-primary font-semibold after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-primary"
        : "text-slate-300 hover:text-white"
    }`;

  return (
    <header className="navbar-glass fixed left-0 right-0 top-0 w-full z-50 border-none">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-sm text-slate-300 sm:px-8">
        <a href="#home" className={`${lexend.className} text-lg tracking-[0.04em] text-primary sm:text-xl`}>
          ayesh.dev
        </a>

        <nav className="hidden items-center gap-8 md:flex"   style={{ fontFamily: "Lexend, sans-serif" }}>
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} className={linkClass(href)} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Button variant="secondary" className={`${lexend.className}`} onClick={() => setResumeOpen(true)}>
            Resume
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:text-white md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-surface/95 pb-6 backdrop-blur-2xl md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 pt-4 text-center"   style={{ fontFamily: "Lexend, sans-serif" }}>
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className={`${lexend.className} rounded-full px-4 py-3 text-sm transition ${
                  activeLink === href ? "bg-white/5 text-primary" : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <Button variant="secondary" className="w-full justify-center" onClick={() => { setResumeOpen(true); setMenuOpen(false); }}>
              Resume
            </Button>
          </div>
        </div>
      )}

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </header>
  );
}
