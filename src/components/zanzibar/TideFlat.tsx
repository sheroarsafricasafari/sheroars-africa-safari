"use client";

import { useState } from "react";

type Tide = "high" | "low";

export default function TideFlat() {
  const [tide, setTide] = useState<Tide>("low");
  const isHigh = tide === "high";
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white bg-[var(--zn-sand-deep)] shadow-[0_22px_48px_-28px_rgb(11_60_93_/_24%)]">
      <div role="group" aria-label="Choose the tide scene" className="flex gap-2 p-4">
        {(["high", "low"] as const).map((value) => (
          <button key={value} type="button" aria-pressed={tide === value} onClick={() => setTide(value)} className={`min-h-11 rounded-full border px-5 font-semibold capitalize focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zn-coral)] ${tide === value ? "border-[var(--zn-ocean)] bg-[var(--zn-ocean)] text-white" : "border-[var(--zn-ocean)]/30 bg-white text-[var(--zn-ocean)]"}`}>
            {value} tide
          </button>
        ))}
      </div>
      <svg viewBox="0 0 800 300" role="img" aria-label={`Illustration of the Zanzibar east coast at ${tide} tide`} className="block w-full">
        <rect width="800" height="300" fill="#d9f3ed" />
        <path d="M0 190 Q200 150 400 190T800 180V300H0Z" fill="#f1e2c6" />
        <g className="transition-transform duration-700 motion-reduce:transition-none" style={{ transform: isHigh ? "translateY(0)" : "translateY(80px)" }}>
          <path d="M0 165 Q200 140 400 165T800 155V300H0Z" fill="#12b5b0" />
          <path d="M380 130h80l-12 22h-56z" fill="#8c4a2f" />
        </g>
        <path d="M160 180v-85m0 0-30 20m30-20 27 20M650 185v-95m0 0-30 20m30-20 27 20" fill="none" stroke="#8c4a2f" strokeWidth="8" strokeLinecap="round" />
        <path d="M270 180h260M300 180v15m45-15v15m45-15v15m45-15v15m45-15v15" stroke="#8c4a2f" strokeWidth="3" />
        {isHigh ? <circle cx="520" cy="145" r="8" fill="#f26b5b" /> : <path d="M570 225h70" stroke="#f26b5b" strokeWidth="5" strokeDasharray="5 6" />}
      </svg>
      <p className="px-5 pb-5 text-base leading-7 text-[var(--zn-ocean)]" aria-live="polite">
        {isHigh
          ? "At high tide the water reaches the shore, so swimming, kayaking and paddleboarding are easier to plan."
          : "At low tide the water retreats across the flats. Walk with reef shoes, look from a respectful distance and check local advice before entering the water."}
      </p>
    </div>
  );
}
