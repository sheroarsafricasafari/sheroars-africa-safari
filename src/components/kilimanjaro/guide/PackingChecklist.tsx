"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PACK_ITEMS, PACKING_CATEGORIES } from "@/data/kilimanjaro-packing";
import { siteConfig } from "@/data/site";
import PrintSectionButton from "./PrintSectionButton";
import usePersistentChecklist from "./usePersistentChecklist";

const STORAGE_KEY = "sheroars-kilimanjaro-packing-v2";
const packingItemIds = new Set(PACK_ITEMS.map((item) => item.id));
const filters = [
  { id: "all", label: "All" },
  { id: "essential", label: "Essentials only" },
  { id: "rent", label: "To rent" },
  { id: "duffel", label: "Duffel" },
  { id: "daypack", label: "Daypack" },
  { id: "summit", label: "Summit night" },
  { id: "wear", label: "Wear on the day" },
] as const;

type Filter = typeof filters[number]["id"];

function packedText(checked: string[]) {
  return PACKING_CATEGORIES.map((category) => {
    const categoryItems = PACK_ITEMS.filter((item) => item.category === category);
    return `${category}\n${categoryItems.map((item) => `${checked.includes(item.id) ? "[x]" : "[ ]"} ${item.name} (${item.qty})`).join("\n")}`;
  }).join("\n\n");
}

export default function PackingChecklist() {
  const { checked, storageMessage, updateChecked } = usePersistentChecklist(
    STORAGE_KEY,
    packingItemIds,
    "Your browser could not restore the saved checklist. You can still use it for this visit.",
    "Your browser could not save the checklist. Keep this page open while you pack.",
  );
  const [rentalItems, setRentalItems] = useState<string[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [hideTicked, setHideTicked] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  const visibleItems = useMemo(() => PACK_ITEMS.filter((item) => {
    if (filter === "essential" && !item.essential) return false;
    if (filter === "rent" && !item.rentable) return false;
    if (filter === "duffel" && item.bag !== "duffel") return false;
    if (filter === "daypack" && item.bag !== "daypack") return false;
    if (filter === "summit" && item.bag !== "summit") return false;
    if (filter === "wear" && item.bag !== "wear") return false;
    if (hideTicked && checked.includes(item.id)) return false;
    const query = search.trim().toLocaleLowerCase();
    return !query || `${item.name} ${item.detail} ${item.category}`.toLocaleLowerCase().includes(query);
  }), [checked, filter, hideTicked, search]);

  const completed = checked.length;
  const essentialTotal = PACK_ITEMS.filter((item) => item.essential).length;
  const essentialDone = PACK_ITEMS.filter((item) => item.essential && checked.includes(item.id)).length;
  const circumference = 2 * Math.PI * 22;
  const rentalHref = `/kilimanjaro/guide/gear-rental?items=${encodeURIComponent(rentalItems.join(","))}`;
  const rentalMessage = rentalItems.length
    ? `Hello She Roars, please confirm rental availability for these Kilimanjaro items: ${PACK_ITEMS.filter((item) => rentalItems.includes(item.id)).map((item) => item.name).join(", ")}.`
    : "Hello She Roars, I would like to ask about Kilimanjaro gear rental.";
  const shareHref = siteConfig.whatsappUrlWithMessage(`My Kilimanjaro packing list\n\n${packedText(checked)}`);

  function toggle(id: string) {
    updateChecked(checked.includes(id) ? checked.filter((value) => value !== id) : [...checked, id]);
  }

  function toggleRental(id: string) {
    setRentalItems((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  }

  async function copyChecklist() {
    if (!navigator.clipboard?.writeText) {
      setCopyStatus("Copy is not available in this browser. You can still print the checklist.");
      return;
    }
    try {
      await navigator.clipboard.writeText(packedText(checked));
      setCopyStatus("Checklist copied.");
    } catch {
      setCopyStatus("The checklist could not be copied. You can still print it.");
    }
  }

  function reset() {
    updateChecked([]);
    setRentalItems([]);
  }

  return (
    <div data-printable="packing-checklist" className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="kili-guide-print-hide flex flex-wrap items-center gap-4">
        <div className="relative grid size-16 place-items-center" role="img" aria-label={`${essentialDone} of ${essentialTotal} essential items packed`}>
          <svg viewBox="0 0 52 52" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
            <circle cx="26" cy="26" r="22" fill="none" stroke="#ded5c7" strokeWidth="4" />
            <circle cx="26" cy="26" r="22" fill="none" stroke="#2f5b49" strokeWidth="4" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - essentialDone / essentialTotal)} strokeLinecap="round" />
          </svg>
          <span className="text-sm font-bold text-earth">{Math.round((essentialDone / essentialTotal) * 100)}%</span>
        </div>
        <div>
          <p aria-live="polite" className="font-semibold text-earth">{completed} of {PACK_ITEMS.length} packed</p>
          <p className="text-sm text-muted">{essentialDone} of {essentialTotal} essential items checked</p>
        </div>
        <div className="ml-auto flex flex-wrap gap-2">
          <PrintSectionButton target="packing-checklist">Print</PrintSectionButton>
          <button type="button" onClick={() => void copyChecklist()} className="min-h-11 rounded-full border border-sand px-4 text-sm font-semibold text-earth">Copy as text</button>
          <a href={shareHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-forest px-4 text-sm font-semibold text-white">Share to WhatsApp</a>
          <button type="button" onClick={reset} className="min-h-11 rounded-full border border-sand px-4 text-sm font-semibold text-earth">Reset</button>
        </div>
      </div>
      {storageMessage ? <p role="status" className="mt-3 text-sm text-terracotta">{storageMessage}</p> : null}
      {copyStatus ? <p role="status" className="mt-2 text-sm text-muted">{copyStatus}</p> : null}
      <div className="kili-guide-print-hide mt-5 grid gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter packing items">
          {filters.map((option) => (
            <button key={option.id} type="button" aria-pressed={filter === option.id} onClick={() => setFilter(option.id)} className={`min-h-10 rounded-full px-3 text-xs font-semibold ${filter === option.id ? "bg-forest text-white" : "border border-sand text-earth"}`}>
              {option.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <label className="grid min-w-56 flex-1 gap-1 text-sm font-semibold text-earth">
            Search the checklist
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} className="min-h-11 rounded-xl border border-sand px-3 font-normal" />
          </label>
          <label className="flex min-h-11 items-center gap-2 text-sm text-earth"><input type="checkbox" checked={hideTicked} onChange={(event) => setHideTicked(event.target.checked)} className="size-4 accent-terracotta" />Hide ticked</label>
        </div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {PACKING_CATEGORIES.map((category) => {
          const categoryItems = visibleItems.filter((item) => item.category === category);
          if (!categoryItems.length) return null;
          return (
            <details key={category} id={`packing-category-${category.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-")}`} open className="rounded-2xl border border-sand p-4">
              <summary className="cursor-pointer font-heading text-lg text-earth">{category} <span className="font-sans text-xs text-muted">({categoryItems.length})</span></summary>
              <div className="mt-3 grid gap-2">
                {categoryItems.map((item) => (
                  <article key={item.id} id={`packing-${item.id}`} className="rounded-xl bg-cream/60 p-3">
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-5 text-earth">
                      <input type="checkbox" checked={checked.includes(item.id)} onChange={() => toggle(item.id)} className="mt-0.5 size-4 shrink-0 accent-terracotta" />
                      <span className={checked.includes(item.id) ? "text-muted line-through" : ""}>
                        <span className="font-semibold">{item.name}</span>
                        {item.essential ? <span className="ml-1 text-xs font-semibold text-terracotta" aria-label="Essential">★ Essential</span> : null}
                        <span className="mt-1 block text-xs leading-5 text-muted">{item.detail}</span>
                        <span className="mt-1 block text-xs text-muted">Quantity: {item.qty} · {item.bag === "wear" ? "Wear on the day" : item.bag === "summit" ? "Summit night" : item.bag}</span>
                      </span>
                    </label>
                    <div className="mt-2 flex flex-wrap items-center gap-2 pl-7">
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${item.status === "rent" ? "bg-gold/25 text-earth" : item.status === "provided" ? "bg-forest/10 text-forest" : "bg-sand/60 text-earth"}`}>
                        {item.status === "rent" ? "Can rent" : item.status === "provided" ? "We provide" : "Bring"}
                      </span>
                      {item.rentable ? <button type="button" aria-pressed={rentalItems.includes(item.id)} onClick={() => toggleRental(item.id)} className="min-h-8 rounded-full border border-terracotta/40 px-3 text-xs font-semibold text-terracotta">{rentalItems.includes(item.id) ? "Added to rental list" : "Rent this"}</button> : null}
                    </div>
                  </article>
                ))}
              </div>
            </details>
          );
        })}
      </div>
      <div className="kili-guide-print-hide mt-5 flex flex-wrap gap-3">
        <a href={rentalItems.length ? rentalHref : "/kilimanjaro/guide/gear-rental"} className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-white">{rentalItems.length ? "Send my rental list" : "Build a rental list"}</a>
        <Link href="/kilimanjaro/guide/gear-rental" className="inline-flex min-h-11 items-center rounded-full border border-terracotta px-5 font-semibold text-terracotta">Compare rental items</Link>
        <a href={siteConfig.whatsappUrlWithMessage(rentalMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-sand px-5 font-semibold text-earth">Ask about rentals on WhatsApp</a>
      </div>
    </div>
  );
}
