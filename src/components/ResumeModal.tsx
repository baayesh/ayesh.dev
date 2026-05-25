'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { useEffect } from 'react';

const PDF_PATH = '/CV of Ayesh Bamunuarachchi.pdf';
const PDF_ENCODED = '/CV%20of%20Ayesh%20Bamunuarachchi.pdf';

interface ResumeModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

const stats = [
  { value: '4+', label: 'Years Exp.' },
  { value: '10+', label: 'Projects' },
  { value: '3', label: 'Languages' },
];

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 sm:p-6 pointer-events-none"
            initial={{ opacity: 0, scale: 0.92, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 32 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          >
            <div
              className="pointer-events-auto relative flex w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_60px_160px_-32px_rgba(0,0,0,0.9)]"
              style={{
                maxHeight: '92vh',
                background: 'linear-gradient(145deg, #1a1430 0%, #120e20 60%, #0e0b1a 100%)',
              }}
            >
              {/* Decorative glow blobs */}
              <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-indigo-600/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl" />

              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

              {/* Header */}
              <div className="relative flex items-center justify-between px-6 py-5 sm:px-8">
                <div className="flex items-center gap-4">
                  {/* Avatar circle */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-indigo-500/30 bg-indigo-500/10 text-base font-bold text-indigo-300 shadow-[0_0_20px_-4px_rgba(99,102,241,0.5)]" style={{ fontFamily: 'Lexend, sans-serif' }}>
                    AB
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500" style={{ fontFamily: 'Lexend, sans-serif' }}>Curriculum Vitae</p>
                    <h2 className="text-sm font-semibold text-white sm:text-base" style={{ fontFamily: 'Lexend, sans-serif' }}>
                      Ayesh Bamunuarachchi
                    </h2>
                  </div>
                </div>

                {/* Stats */}
                <div className="hidden items-center gap-6 sm:flex">
                  {stats.map((s) => (
                    <div key={s.label} className="text-center">
                      <p className="text-base font-bold text-indigo-300" style={{ fontFamily: 'Lexend, sans-serif' }}>{s.value}</p>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500" style={{ fontFamily: 'Lexend, sans-serif' }}>{s.label}</p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
                  aria-label="Close"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>

              {/* Divider */}
              <div className="mx-6 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent sm:mx-8" />

              {/* PDF Viewer */}
              <div className="relative min-h-0 flex-1 px-4 py-4 sm:px-6">
                <div className="relative h-full overflow-hidden rounded-xl border border-white/8 shadow-[inset_0_0_40px_rgba(0,0,0,0.4)]" style={{ minHeight: '55vh' }}>
                  {/* Corner accents */}
                  <span className="absolute top-0 left-0 h-8 w-8 border-t-2 border-l-2 border-indigo-500/40 rounded-tl-xl pointer-events-none z-10" />
                  <span className="absolute top-0 right-0 h-8 w-8 border-t-2 border-r-2 border-indigo-500/40 rounded-tr-xl pointer-events-none z-10" />
                  <span className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-indigo-500/40 rounded-bl-xl pointer-events-none z-10" />
                  <span className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-indigo-500/40 rounded-br-xl pointer-events-none z-10" />

                  <object
                    data={`${PDF_ENCODED}#toolbar=0&navpanes=0&scrollbar=1`}
                    type="application/pdf"
                    className="h-full w-full"
                    style={{ minHeight: '55vh' }}
                    title="Ayesh Bamunuarachchi CV"
                  >
                    {/* Fallback for browsers that can't render PDF inline */}
                    <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                      <p className="text-sm text-slate-400" style={{ fontFamily: 'Lexend, sans-serif' }}>
                        Your browser doesn&apos;t support inline PDF viewing.
                      </p>
                      <a
                        href={PDF_ENCODED}
                        download="Ayesh_Bamunuarachchi_CV.pdf"
                        className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400"
                        style={{ fontFamily: 'Lexend, sans-serif' }}
                      >
                        <FiDownload className="h-4 w-4" />
                        Download CV
                      </a>
                    </div>
                  </object>
                </div>
              </div>

              {/* Footer */}
              <div className="mx-6 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent sm:mx-8" />
              <div className="relative flex items-center justify-between px-6 py-4 sm:px-8">
                {/* Social links */}
                <div className="flex items-center gap-2">
                  {[
                    { icon: <FiMail className="h-4 w-4" />, href: 'mailto:ayeshbamunuarachchi@gmail.com', label: 'Email' },
                    { icon: <FiLinkedin className="h-4 w-4" />, href: 'https://linkedin.com/in/ayeshb', label: 'LinkedIn' },
                    { icon: <FiGithub className="h-4 w-4" />, href: 'https://github.com/ayeshb', label: 'GitHub' },
                  ].map(({ icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300"
                    >
                      {icon}
                    </a>
                  ))}
                </div>

                {/* Download button */}
                <motion.a
                  href={PDF_PATH}
                  download="Ayesh_Bamunuarachchi_CV.pdf"
                  className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_32px_-8px_rgba(99,102,241,0.7)] ring-1 ring-indigo-400/20 transition hover:bg-indigo-400"
                  style={{ fontFamily: 'Lexend, sans-serif' }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                >
                  <FiDownload className="h-4 w-4" />
                  Download CV
                </motion.a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
