"use client";

import { useState } from "react";
import PrintSectionButton from "../PrintSectionButton";
import usePersistentChecklist from "../usePersistentChecklist";

const groups = [
  { title: "Products", items: ["Your usual products plus a few extra"] },
  { title: "Hygiene", items: ["Opaque waste bags", "Wet wipes", "Hand sanitiser", "Spare underwear", "A small bag for clean and used items"] },
  { title: "Comfort", items: ["A bottle of warm water in your sleeping bag at night", "Your usual comfort tools"] },
  { title: "Plan", items: ["A note of your cycle dates and expected climb dates", "An honest chat with your guide on day one if you want privacy support"] },
] as const;
const allowed = new Set<string>(groups.flatMap((group) => group.items));
const storageKey = "sheroars-period-planning-v1";

export default function PeriodReadyChecklist() {
  const { checked, storageMessage, updateChecked } = usePersistentChecklist(
    storageKey,
    allowed,
    "Saved checks could not be restored. You can still use the list during this visit.",
    "This browser could not save the checklist. Your checks remain available during this visit.",
  );
  const [copyMessage, setCopyMessage] = useState("");

  async function copyList() {
    try {
      await navigator.clipboard.writeText(groups.map((group) => `${group.title}\n${group.items.map((item) => `${checked.includes(item) ? "[x]" : "[ ]"} ${item}`).join("\n")}`).join("\n\n"));
      setCopyMessage("Checklist copied.");
    } catch {
      setCopyMessage("Could not copy the checklist. You can print it instead.");
    }
  }

  return (
    <section data-printable="period-ready-checklist" className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="kili-guide-print-hide flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="font-semibold text-earth">{checked.length} of {allowed.size} ready</p>
        <div className="flex gap-2"><PrintSectionButton target="period-ready-checklist">Print</PrintSectionButton><button type="button" onClick={() => void copyList()} className="min-h-11 rounded-full border border-sand px-4 text-sm font-semibold text-earth">Copy as text</button></div>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {groups.map((group) => (
          <fieldset key={group.title} className="rounded-2xl border border-sand p-4">
            <legend className="px-2 font-heading text-lg text-earth">{group.title}</legend>
            <ul className="grid gap-2">{group.items.map((item) => <li key={item}><label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted"><input type="checkbox" checked={checked.includes(item)} onChange={() => updateChecked(checked.includes(item) ? checked.filter((value) => value !== item) : [...checked, item])} className="mt-1 size-4 accent-terracotta" />{item}</label></li>)}</ul>
          </fieldset>
        ))}
      </div>
      {storageMessage || copyMessage ? <p role="status" className="mt-3 text-sm text-muted">{copyMessage || storageMessage}</p> : null}
    </section>
  );
}
