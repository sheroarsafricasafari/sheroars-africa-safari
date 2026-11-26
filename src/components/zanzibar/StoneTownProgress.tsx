"use client";

import { useEffect, useState } from "react";

export default function StoneTownProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-20 z-30 h-1 bg-[var(--zn-saffron)]/20">
      <div className="h-full origin-left bg-[var(--zn-saffron)] transition-transform duration-100 motion-reduce:transition-none" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
