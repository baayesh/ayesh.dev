import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-primary/10 py-12 text-slate-400">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 text-center md:flex-row md:items-center md:justify-between md:px-12">
        <div className="font-semibold text-white" style={{ fontFamily: "Lexend, sans-serif" }}>ayesh.dev</div>
        <div style={{ fontFamily: "Lexend, sans-serif" }}>© 2026 DevArchitect. Built with precision.</div>
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <a href="#" className="inline-flex items-center gap-2 transition hover:text-primary" style={{ fontFamily: "Lexend, sans-serif" }}>
            <FiGithub className="text-base" />
            GitHub
          </a>
          <a href="#" className="inline-flex items-center gap-2 transition hover:text-primary" style={{ fontFamily: "Lexend, sans-serif" }}>
            <FiLinkedin className="text-base" />
            LinkedIn
          </a>
          <a href="#" className="inline-flex items-center gap-2 transition hover:text-primary" style={{ fontFamily: "Lexend, sans-serif" }}>
            <FiTwitter className="text-base" />
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}
