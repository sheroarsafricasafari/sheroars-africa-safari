"use client";

import { SUMMIT_CHECKLIST } from "@/data/kilimanjaro-summit-night";
import PrintSectionButton from "./PrintSectionButton";
import usePersistentChecklist from "./usePersistentChecklist";

const storageKey = "sheroars-summit-checklist-v1";
const checklistItems = new Set(SUMMIT_CHECKLIST);

export default function SummitChecklist() {
  const { checked, storageMessage, updateChecked } = usePersistentChecklist(
    storageKey,
    checklistItems,
    "Saved checks could not be restored. You can still use this list for your visit.",
    "Saved checks are unavailable in this browser. Your list still works for this visit.",
  );

  return (
    <section data-printable="summit-checklist" className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="kili-guide-print-hide flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm font-semibold text-earth">{checked.length} of {SUMMIT_CHECKLIST.length} ready</p>
        <PrintSectionButton target="summit-checklist">Print checklist</PrintSectionButton>
      </div>
      {storageMessage ? <p role="status" className="mt-3 text-sm text-muted">{storageMessage}</p> : null}
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {SUMMIT_CHECKLIST.map((item) => <li key={item}><label className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl bg-cream/60 p-3 text-sm leading-5 text-earth"><input type="checkbox" checked={checked.includes(item)} onChange={() => updateChecked(checked.includes(item) ? checked.filter((value) => value !== item) : [...checked, item])} className="mt-0.5 size-4 accent-terracotta" /><span>{item}</span></label></li>)}
      </ul>
    </section>
  );
}
