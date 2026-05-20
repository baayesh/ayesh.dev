'use client';

import { useRef, type MouseEvent } from "react";

export function useMouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    glowRef.current?.style.setProperty("--mouse-x", `${x}px`);
    glowRef.current?.style.setProperty("--mouse-y", `${y}px`);
  };

  return { glowRef, handleMouseMove };
}
