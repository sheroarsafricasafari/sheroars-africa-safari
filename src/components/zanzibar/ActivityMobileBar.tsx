"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function ActivityMobileBar({ href, price }: { href: string; price: string }) {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return footerVisible ? null : (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--zn-lagoon-deep)]/20 bg-[var(--zn-foam)]/95 p-3 shadow-[0_-8px_24px_rgb(6_30_51_/_12%)] backdrop-blur sm:hidden">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <p className="text-sm font-bold text-[var(--zn-ocean)]">{price}</p>
        <Link href={href} className="inline-flex min-h-11 items-center rounded-full bg-[var(--zn-coral)] px-5 text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zn-ocean)]">Ask about this tour</Link>
      </div>
    </div>
  );
}
