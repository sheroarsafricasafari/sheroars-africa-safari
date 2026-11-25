"use client";

import { useState } from "react";
import { ALTITUDE_SYMPTOMS, getAltitudeUrgency } from "@/lib/altitude";

const guidance = {
  clear: {
    title: "Keep checking in",
    detail: "Keep walking slowly, keep drinking and keep checking in with your guide.",
    style: "border-forest/30 bg-forest/5",
  },
  caution: {
    title: "Amber: tell your guide",
    detail: "These can be signs of mild altitude illness. Tell your guide now. Do not go higher until you feel better. Rest, drink and eat.",
    style: "border-gold/60 bg-gold/15",
  },
  urgent: {
    title: "Red: tell your guide immediately",
    detail: "These can be signs of a serious condition. Descent is the treatment.",
    style: "border-red-700/40 bg-red-50",
  },
} as const;

export default function AltitudeTrafficLight() {
  const [selected, setSelected] = useState<string[]>([]);
  const urgency = getAltitudeUrgency(selected);
  const result = urgency === "caution" && selected.length === 1 && selected[0] === "breathless-easy"
    ? { ...guidance.caution, detail: "Tell your guide; this needs checking." }
    : guidance[urgency];

  function toggle(id: string) {
    setSelected((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  }

  return (
    <div className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <p className="text-sm leading-6 text-muted">Use this checklist to prompt an honest conversation. It does not diagnose a condition or decide whether it is safe to continue.</p>
      <fieldset className="mt-5 grid gap-2 sm:grid-cols-2">
        <legend className="mb-3 font-semibold text-earth">What are you experiencing?</legend>
        {ALTITUDE_SYMPTOMS.map((symptom) => (
          <label key={symptom.id} className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border border-sand p-3 text-sm leading-5 text-earth">
            <input type="checkbox" checked={selected.includes(symptom.id)} onChange={() => toggle(symptom.id)} className="mt-0.5 size-4 accent-terracotta" />
            {symptom.label}
          </label>
        ))}
      </fieldset>
      <div role="status" aria-live="polite" className={`mt-5 rounded-2xl border p-4 ${result.style}`}>
        <h3 className="font-semibold text-earth">{result.title}</h3>
        <p className="mt-1 text-sm leading-6 text-muted">{result.detail}</p>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">This tool does not diagnose. Your guide and medical staff make the decisions.</p>
    </div>
  );
}
