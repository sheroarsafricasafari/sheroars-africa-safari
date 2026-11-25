"use client";

import { useState } from "react";
import { ENTRY_CHECKLIST } from "@/data/kilimanjaro-permits";
import PrintSectionButton from "../PrintSectionButton";
import usePersistentChecklist from "../usePersistentChecklist";

const storageKey = "sheroars-tanzania-documents-v1";
const allowedItems = new Set<string>(ENTRY_CHECKLIST);

export default function DocumentsChecklist() {
  const { checked, storageMessage, updateChecked } = usePersistentChecklist(
    storageKey,
    allowedItems,
    "Saved checks could not be restored. You can still use the list during this visit.",
    "This browser could not save the checklist. Your checks remain available during this visit.",
  );
  const [copyMessage, setCopyMessage] = useState("");

  async function copyList() {
    const text = ENTRY_CHECKLIST.map((item) => `${checked.includes(item) ? "[x]" : "[ ]"} ${item}`).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopyMessage("Checklist copied.");
    } catch {
      setCopyMessage("Could not copy the checklist. You can print it instead.");
    }
  }

  return (
    <section data-printable="documents-checklist" className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="kili-guide-print-hide flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="font-semibold text-earth">{checked.length} of {ENTRY_CHECKLIST.length} ready</p>
        <div className="flex gap-2"><PrintSectionButton target="documents-checklist">Print checklist</PrintSectionButton><button type="button" onClick={() => void copyList()} className="min-h-11 rounded-full border border-sand px-4 text-sm font-semibold text-earth">Copy as text</button></div>
      </div>
      {storageMessage ? <p role="status" className="mt-3 text-sm text-muted">{storageMessage}</p> : null}
      {copyMessage ? <p role="status" className="mt-2 text-sm text-muted">{copyMessage}</p> : null}
      <ul className="mt-4 grid gap-2">
        {ENTRY_CHECKLIST.map((item) => <li key={item}><label className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border border-sand p-3 text-sm leading-6 text-earth"><input type="checkbox" checked={checked.includes(item)} onChange={() => updateChecked(checked.includes(item) ? checked.filter((value) => value !== item) : [...checked, item])} className="mt-1 size-4 accent-terracotta" />{item}</label></li>)}
      </ul>
    </section>
  );
}
