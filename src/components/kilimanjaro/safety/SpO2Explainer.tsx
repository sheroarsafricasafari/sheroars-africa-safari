"use client";

import { useState } from "react";

function guidance(value: number) {
  if (value >= 95) return { title: "95 to 100: typical sea-level range", text: "At sea level, this is a common normal resting range. Readings at altitude are typically lower.", color: "#2f6b48" };
  if (value >= 85) return { title: "85 to 94: can be common on the mountain", text: "Keep monitoring and consider the reading alongside symptoms, sleep and the overall trend.", color: "#c28b22" };
  if (value >= 80) return { title: "80 to 84: a lower reading", text: "Repeat checks and assess symptoms. Your guide considers the whole picture, not one number.", color: "#c66a2b" };
  return { title: "Below 80: closer monitoring", text: "Typical practice is to watch closely, repeat checks and consider rest or descent based on symptoms and the trend.", color: "#a83b32" };
}

export default function SpO2Explainer() {
  const [reading, setReading] = useState(92);
  const current = guidance(reading);
  const progress = (reading - 60) / 40;
  const circumference = Math.PI * 90;
  return (
    <div className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="grid items-center gap-5 md:grid-cols-[minmax(0,0.8fr)_1fr]">
        <div className="min-w-0">
          <label htmlFor="spo2-reading" className="font-semibold text-earth">SpO2 reading: {reading}%</label>
          <input id="spo2-reading" type="range" min="60" max="100" step="1" value={reading} onChange={(event) => setReading(Number(event.target.value))} className="mt-4 block w-full accent-terracotta" aria-valuetext={`${reading} percent oxygen saturation`} />
          <div className="mt-4 rounded-2xl border-l-4 p-4" style={{ borderColor: current.color, backgroundColor: `${current.color}12` }} aria-live="polite">
            <h3 className="font-semibold text-earth">{current.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{current.text}</p>
            <p className="mt-2 text-xs text-muted">Educational example only, not a medical threshold or diagnosis.</p>
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm">
          <svg viewBox="0 0 220 130" role="img" aria-label={`Illustrative SpO2 gauge shows ${reading} percent`} className="w-full">
            <path d="M 20 110 A 90 90 0 0 1 200 110" fill="none" stroke="#e9e1d2" strokeWidth="18" strokeLinecap="round" />
            <path d="M 20 110 A 90 90 0 0 1 200 110" fill="none" stroke={current.color} strokeWidth="18" strokeLinecap="round" strokeDasharray={`${circumference * progress} ${circumference}`} />
            <text x="110" y="93" textAnchor="middle" fill="#28362f" fontSize="30" fontWeight="700">{reading}%</text>
            <text x="20" y="128" fill="#5b665f" fontSize="11">60</text><text x="187" y="128" fill="#5b665f" fontSize="11">100</text>
          </svg>
        </div>
      </div>
      <p className="mt-4 rounded-xl bg-sand/60 p-4 text-sm leading-6 text-earth">A single number never decides. Your guide reads the number together with how you look, how you feel and how you slept.</p>
    </div>
  );
}
