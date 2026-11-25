"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Copy, Search } from "lucide-react";
import type { GuideFaq } from "@/data/kilimanjaro-guide";

const CATEGORIES = ["All", "Planning", "Routes", "Cost", "Training", "Health and altitude", "Gear", "On the mountain", "Logistics", "Experience"] as const;

function subscribeToHashChange(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getHashSnapshot() {
  return window.location.hash.slice(1);
}

function getServerHashSnapshot() {
  return "";
}

function questionId(question: string) {
  return question.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function Highlight({ text, query }: { text: string; query: string }) {
  const terms = query.trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return text;
  const pattern = new RegExp(`(${terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return text.split(pattern).map((part, index) =>
    terms.some((term) => part.toLowerCase() === term.toLowerCase())
      ? <mark key={`${part}-${index}`} className="rounded bg-gold/40 px-0.5 text-earth">{part}</mark>
      : part,
  );
}

export default function FaqExplorer({ items }: { items: GuideFaq[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const activeCategory = searchParams.get("category") ?? "All";
  const [allOpen, setAllOpen] = useState(false);
  const [copiedId, setCopiedId] = useState("");
  const hashId = useSyncExternalStore(subscribeToHashChange, getHashSnapshot, getServerHashSnapshot);

  useEffect(() => {
    if (hashId) document.getElementById(hashId)?.scrollIntoView({ block: "start" });
  }, [hashId]);

  const counts = useMemo(() => items.reduce<Record<string, number>>((result, item) => {
    result[item.category] = (result[item.category] ?? 0) + 1;
    return result;
  }, {}), [items]);
  const filtered = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return items.filter((item) => {
      const categoryMatches = activeCategory === "All" || item.category === activeCategory;
      const text = `${item.question} ${item.answer} ${item.category}`.toLowerCase();
      return categoryMatches && terms.every((term) => text.includes(term));
    });
  }, [activeCategory, items, query]);

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (!value || value === "All") next.delete(key);
    else next.set(key, value);
    const suffix = next.size ? `?${next.toString()}` : "";
    router.replace(`${pathname}${suffix}`, { scroll: false });
  }

  async function copyQuestionLink(id: string) {
    const url = `${window.location.origin}${pathname}${window.location.search}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(""), 1800);
    } catch {
      window.prompt("Copy this FAQ link", url);
      setCopiedId("");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="font-heading text-xl text-earth">Browse topics</h2>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
          {CATEGORIES.map((category) => {
            const count = category === "All" ? items.length : counts[category] ?? 0;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => updateParam("category", category)}
                className={`flex min-h-11 shrink-0 items-center justify-between gap-4 rounded-full px-4 text-sm font-semibold lg:w-full lg:rounded-xl ${activeCategory === category ? "bg-forest text-white" : "border border-sand bg-white text-earth"}`}
              >
                {category}<span aria-label={`${count} questions`} className="text-xs opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </aside>

      <div>
        <label htmlFor="kilimanjaro-faq-search" className="sr-only">Search Kilimanjaro questions</label>
        <div className="flex min-h-12 items-center gap-3 rounded-2xl border border-sand bg-white px-4 shadow-sm focus-within:ring-2 focus-within:ring-terracotta">
          <Search aria-hidden="true" size={18} className="shrink-0 text-muted" />
          <input
            id="kilimanjaro-faq-search"
            type="search"
            value={query}
            onChange={(event) => updateParam("q", event.target.value)}
            placeholder="Search routes, costs, altitude..."
            className="min-h-12 w-full bg-transparent text-earth outline-none placeholder:text-muted"
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-muted">{filtered.length} question{filtered.length === 1 ? "" : "s"} found</p>
          <button type="button" onClick={() => setAllOpen((value) => !value)} className="min-h-11 rounded-full border border-sand bg-white px-4 text-sm font-semibold text-earth hover:border-gold">
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
        {filtered.length ? (
          <div className="mt-4 grid gap-3">
            {filtered.map((item) => {
              const id = questionId(item.question);
              return (
                <details key={id} id={id} open={allOpen || hashId === id} className="group scroll-mt-28 rounded-2xl border border-sand bg-white px-5 py-4 shadow-sm open:bg-cream sm:px-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-earth marker:hidden [&::-webkit-details-marker]:hidden">
                    <span><span className="mb-1 block text-xs font-medium uppercase tracking-wide text-terracotta">{item.category}</span><Highlight text={item.question} query={query} /></span>
                    <span aria-hidden="true" className="text-xl text-terracotta group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-3xl pb-2 pt-4 text-sm leading-7 text-muted"><Highlight text={item.answer} query={query} /></p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    {item.href ? <Link href={item.href} className="inline-flex min-h-11 items-center font-semibold text-terracotta underline underline-offset-4">Read more</Link> : null}
                    <button type="button" onClick={() => void copyQuestionLink(id)} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-earth underline underline-offset-4">
                      <Copy aria-hidden="true" size={15} />{copiedId === id ? "Link copied" : "Copy link"}
                    </button>
                  </div>
                </details>
              );
            })}
          </div>
        ) : (
          <p className="mt-4 rounded-2xl border border-sand bg-white p-6 text-muted">No questions match those filters. Try a broader search or choose another topic.</p>
        )}
      </div>
    </div>
  );
}
