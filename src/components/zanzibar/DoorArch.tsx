"use client";

import { useState, type ReactNode } from "react";

export default function DoorArch({
  children,
  label,
  detail,
  className = "",
}: {
  children: ReactNode;
  label: string;
  detail: string;
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`zanzibar-door-arch group/arch relative isolate overflow-hidden border-[10px] border-[var(--zn-clove)] bg-[var(--zn-midnight)] p-2 shadow-2xl ${className}`}>
      <button type="button" aria-expanded={isOpen} aria-label={isOpen ? `${label}. ${detail} Close details.` : `Show details for ${label}`} onClick={() => setIsOpen(!isOpen)} className="absolute inset-2 z-10 overflow-hidden rounded-[inherit] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--zn-saffron)]">
        <span aria-hidden="true" className="absolute inset-0 bg-[var(--zn-sunset)]" />
        {children}
        {isOpen
          ? <span className="absolute inset-2 z-20 flex items-center justify-center rounded-lg bg-[var(--zn-midnight)]/90 p-4 text-center text-sm font-semibold leading-6 text-white">{detail}</span>
          : <span className="absolute inset-x-2 bottom-2 rounded-lg bg-[var(--zn-midnight)]/85 px-3 py-2 text-center text-xs font-semibold text-white">Open door detail</span>}
      </button>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 origin-left border-r border-[var(--zn-saffron)]/50 bg-[linear-gradient(90deg,#8c4a2f,#5a2c25)] opacity-25 transition-transform duration-700 ease-out group-hover/arch:-translate-x-1/3 group-focus-within/arch:-translate-x-1/3 motion-reduce:transform-none motion-reduce:transition-none" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 origin-right border-l border-[var(--zn-saffron)]/50 bg-[linear-gradient(270deg,#8c4a2f,#5a2c25)] opacity-25 transition-transform duration-700 ease-out group-hover/arch:translate-x-1/3 group-focus-within/arch:translate-x-1/3 motion-reduce:transform-none motion-reduce:transition-none" />
    </div>
  );
}
