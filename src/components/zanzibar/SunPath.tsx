"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export default function SunPath({ children, className }: { children?: ReactNode; className?: string }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = sceneRef.current?.getBoundingClientRect();
        if (!rect) return;
        const total = rect.height + window.innerHeight;
        setProgress(Math.max(0, Math.min(1, (window.innerHeight - rect.top) / total)));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    reduced.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  const sunX = 12 + progress * 76;
  const sunY = 62 - Math.sin(progress * Math.PI) * 44;
  return (
    <div ref={sceneRef} className={cn("relative min-h-[72vh] overflow-hidden rounded-[2rem] bg-[var(--zn-sunset)] p-6 text-[var(--zn-midnight)] sm:p-10", className)}>
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--zn-lagoon)]/70 via-[var(--zn-coral)]/40 to-[var(--zn-midnight)]/30 transition-colors" style={{ opacity: 0.3 + progress * 0.7 }} />
      <svg aria-hidden="true" viewBox="0 0 100 70" className="absolute inset-x-8 top-8 h-2/3 w-[calc(100%-4rem)] overflow-visible">
        <path d="M8 62 Q50 -12 92 62" fill="none" stroke="rgb(255 255 255 / .65)" strokeDasharray="2 2" strokeWidth="1" />
        <circle cx={sunX} cy={sunY} r="5" fill="#f2a93b" className="drop-shadow-[0_0_16px_rgba(255,208,138,.9)]" />
      </svg>
      <div className="relative z-10 mt-36 max-w-2xl">{children}</div>
      <span className="absolute bottom-6 left-6 text-xs font-bold uppercase tracking-[0.16em] text-white">Daylight</span>
      <span className="absolute bottom-6 right-6 text-xs font-bold uppercase tracking-[0.16em] text-white">Sunset</span>
    </div>
  );
}
