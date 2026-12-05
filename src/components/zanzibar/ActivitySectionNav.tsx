"use client";

import Link from "next/link";

export default function ActivitySectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="sticky top-[78px] z-20 border-y border-[var(--zn-lagoon-deep)]/15 bg-[var(--zn-foam)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 sm:px-8">
        {sections.map((section) => (
          <Link key={section.id} href={`#${section.id}`} className="min-h-11 shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-[var(--zn-ocean)] hover:bg-[var(--zn-sand-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--zn-coral)]">
            {section.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
