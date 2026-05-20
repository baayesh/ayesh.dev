'use client';

import { motion } from 'framer-motion';
import type { ReactElement } from 'react';
import {
  SiGo,
  SiReact,
  SiRedis,
  SiRust,
  SiWebassembly,
  SiTypescript,
  SiPython,
  SiDocker,
  SiGit,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiJavascript,
  SiHtml5,
  SiFlutter,
  SiSpringboot,
  SiRabbitmq,
  SiSonar,
} from 'react-icons/si';
import { FiLock, FiCloud, FiCode } from 'react-icons/fi';

interface TagProps {
  readonly label: string;
  readonly icon?: ReactElement;
}

const tagIconMap: Record<string, ReactElement> = {
  react: <SiReact />,
  go: <SiGo />,
  redis: <SiRedis />,
  rust: <SiRust />,
  webassembly: <SiWebassembly />,
  cryptography: <FiLock />,
  typescript: <SiTypescript />,
  python: <SiPython />,
  docker: <SiDocker />,
  git: <SiGit />,
  mysql: <SiMysql />,
  postgresql: <SiPostgresql />,
  mongodb: <SiMongodb />,
  javascript: <SiJavascript />,
  'html / css': <SiHtml5 />,
  'html/css': <SiHtml5 />,
  flutter: <SiFlutter />,
  'react native': <SiReact />,
  'spring boot': <SiSpringboot />,
  rabbitmq: <SiRabbitmq />,
  sonarqube: <SiSonar />,
  aws: <FiCloud />,
  azure: <FiCloud />,
  webhooks: <FiCode />,
};

export default function Tag({ label, icon }: TagProps) {
  const normalized = label.toLowerCase();
  const resolvedIcon = icon ?? tagIconMap[normalized];

  return (
    <motion.span
      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-200 shadow-[0_0_0_1px_rgba(255,255,255,0.03)]"
      whileHover={{
        borderColor: "rgba(99, 102, 241, 0.5)",
        backgroundColor: "rgba(99, 102, 241, 0.1)",
        scale: 1.05,
      }}
      transition={{ duration: 0.2 }}
      style={{ fontFamily: "Lexend, sans-serif" }}
    >
      {resolvedIcon && <span className="text-[13px] opacity-80" style={{ fontFamily: "Lexend, sans-serif" }}>{resolvedIcon}</span>}
      <span style={{ fontFamily: "Lexend, sans-serif" }}>{label}</span>
    </motion.span>
  );
}
