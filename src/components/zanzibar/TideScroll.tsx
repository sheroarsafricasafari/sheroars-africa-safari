"use client";

import { useEffect, useState } from "react";

export default function TideScroll() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const range = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0);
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
    <div aria-hidden="true" className="fixed bottom-8 right-3 top-28 z-40 hidden w-1 rounded-full bg-[var(--zn-ocean)]/15 lg:block motion-reduce:top-1/2 motion-reduce:h-1/4">
      <div className="absolute bottom-0 w-full rounded-full bg-[var(--zn-lagoon-deep)] transition-[height] duration-150 motion-reduce:h-1/2" style={{ height: `${progress * 100}%` }}>
        <span className="absolute -left-1 -top-1 size-3 rounded-full border-2 border-[var(--zn-foam)] bg-[var(--zn-lagoon)]" />
      </div>
    </div>
  );
}
