'use client';

import type { ReactNode } from "react";
import { useMouseGlow } from "@/hooks/useMouseGlow";

interface GlowSectionProps {
  children: ReactNode;
  id: string;
  className?: string;
}

export function GlowSection({ children, id, className = "" }: GlowSectionProps) {
  const { glowRef, handleMouseMove } = useMouseGlow();

  return (
    <section
      id={id}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        ref={glowRef}
        className="glow-effect absolute inset-0 pointer-events-none"
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
