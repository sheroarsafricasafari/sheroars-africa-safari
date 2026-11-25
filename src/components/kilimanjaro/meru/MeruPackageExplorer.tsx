"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import AltitudeProfile from "@/components/kilimanjaro/AltitudeProfile";
import AnimatedPrice from "@/components/kilimanjaro/route/AnimatedPrice";
import DayCard from "@/components/kilimanjaro/route/DayCard";
import Button from "@/components/ui/Button";
import { MERU_PACKAGES, meruDays, meruPrice, meruProfile } from "@/data/kilimanjaro-meru";
import { SEASON_LABELS, TIER_COPY, type GroupSize, type SeasonKey, type TierKey } from "@/data/kilimanjaro-packages";

const sizes: GroupSize[] = [1, 2, 4, 6];
const sizeLabels: Record<GroupSize, string> = { 1: "Solo", 2: "2", 4: "4", 6: "6" };

function isSize(value: number): value is GroupSize {
  return sizes.includes(value as GroupSize);
}

export default function MeruPackageExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();
  const query = search.toString();
  const params = new URLSearchParams(query);
  const [tier, setTier] = useState<TierKey>(params.get("tier") === "luxury" ? "luxury" : "midRange");
  const [season, setSeason] = useState<SeasonKey>(params.get("season") === "green" ? "green" : "peak");
  const sizeValue = Number(params.get("size"));
  const [size, setSize] = useState<GroupSize>(isSize(sizeValue) ? sizeValue : 2);
  const [openSlug, setOpenSlug] = useState<string | null>(params.get("package"));

  const sync = (next: { tier?: TierKey; season?: SeasonKey; size?: GroupSize; package?: string | null }) => {
    const updated = new URLSearchParams(query);
    if (next.tier) {
      if (next.tier === "midRange") updated.delete("tier");
      else updated.set("tier", next.tier);
    }
    if (next.season) {
      if (next.season === "peak") updated.delete("season");
      else updated.set("season", next.season);
    }
    if (next.size) {
      if (next.size === 2) updated.delete("size");
      else updated.set("size", String(next.size));
    }
    if ("package" in next) {
      if (next.package) updated.set("package", next.package);
      else updated.delete("package");
    }
    router.replace(updated.size ? `${pathname}?${updated.toString()}#packages` : `${pathname}#packages`, { scroll: false });
  };

  return (
    <div className="space-y-7">
      <div className="sticky top-[78px] z-20 grid gap-4 rounded-2xl border border-sand bg-cream/95 p-4 shadow-sm backdrop-blur md:grid-cols-3">
        <div>
          <div className="flex items-center justify-between"><p className="text-sm font-semibold text-earth">Comfort level</p><details className="relative"><summary className="min-h-11 cursor-pointer px-2 text-sm font-semibold text-terracotta underline">Compare tiers</summary><div className="absolute right-0 z-30 mt-2 w-[min(90vw,28rem)] rounded-2xl border border-sand bg-white p-4 text-sm leading-6 text-muted shadow-lift"><p><strong className="text-earth">Mid-range:</strong> {TIER_COPY.midRange.tagline}</p><p className="mt-2"><strong className="text-earth">Luxury:</strong> private room where available, two guides, private chef and extras. Confirmed in your quote.</p></div></details></div>
          <div className="mt-2 flex gap-2">{(["midRange", "luxury"] as TierKey[]).map((value) => <button key={value} type="button" aria-pressed={tier === value} onClick={() => { setTier(value); sync({ tier: value }); }} className={`min-h-11 flex-1 rounded-full border px-3 text-sm font-semibold ${tier === value ? "border-forest bg-forest text-white" : "border-sand bg-white text-earth"}`}>{TIER_COPY[value].name}</button>)}</div>
        </div>
        <div><p className="text-sm font-semibold text-earth">Season</p><div className="mt-2 flex gap-2">{(["peak", "green"] as SeasonKey[]).map((value) => <button key={value} type="button" aria-pressed={season === value} onClick={() => { setSeason(value); sync({ season: value }); }} className={`min-h-11 flex-1 rounded-full border px-3 text-sm font-semibold ${season === value ? "border-gold bg-gold/25 text-earth" : "border-sand bg-white text-earth"}`}>{SEASON_LABELS[value].name}</button>)}</div></div>
        <div><p className="text-sm font-semibold text-earth">Group size</p><div className="mt-2 flex gap-2">{sizes.map((value) => <button key={value} type="button" aria-pressed={size === value} onClick={() => { setSize(value); sync({ size: value }); }} className={`min-h-11 flex-1 rounded-full border px-2 text-sm font-semibold ${size === value ? "border-terracotta bg-terracotta text-white" : "border-sand bg-white text-earth"}`}>{sizeLabels[value]}</button>)}</div></div>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {MERU_PACKAGES.map((pkg) => {
          const price = meruPrice(pkg.slug, tier, season, size);
          const isOpen = openSlug === pkg.slug;
          const quote = `/plan-your-safari?type=private&package=${pkg.slug}&tier=${tier}&size=${size}&season=${season}`;
          return <article key={pkg.slug} className="flex h-full flex-col rounded-3xl border border-sand bg-white p-5 shadow-card">
            {pkg.recommended ? <span className="mb-3 w-fit rounded-full bg-gold px-3 py-1 text-xs font-semibold text-earth">Recommended</span> : null}
            <p className="text-xs font-semibold uppercase tracking-wide text-terracotta">{pkg.days} days · {pkg.accommodation}</p>
            <h3 className="mt-2 font-heading text-2xl text-earth">{pkg.name}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{pkg.hook}</p>
            <ul className="mt-4 space-y-2 text-sm leading-5 text-muted">{pkg.highlights.map((item) => <li key={item} className="flex gap-2"><Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-terracotta" />{item}</li>)}</ul>
            <p className="mt-5 border-t border-sand pt-4 font-heading text-3xl text-earth"><AnimatedPrice value={price} /><span className="block font-body text-xs text-muted">USD per person</span></p>
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              <button type="button" aria-expanded={isOpen} onClick={() => { const next = isOpen ? null : pkg.slug; setOpenSlug(next); sync({ package: next }); }} className="inline-flex min-h-11 items-center rounded-full border border-terracotta px-4 text-sm font-semibold text-terracotta">{isOpen ? "Hide itinerary" : "View itinerary"}</button>
              <Button href={quote} size="sm">Request a quote</Button>
            </div>
          </article>;
        })}
      </div>
      {openSlug ? (() => {
        const selected = MERU_PACKAGES.find((item) => item.slug === openSlug);
        if (!selected) return null;
        const days = meruDays(selected.slug);
        return <section aria-label={`${selected.name} day-by-day itinerary`} className="rounded-3xl border border-sand bg-sand/40 p-4 sm:p-6">
          <h3 className="font-heading text-2xl text-earth">{selected.name}, day by day</h3>
          <div className="mt-4 rounded-2xl border border-sand bg-white p-4"><AltitudeProfile profile={meruProfile(selected.slug)} routeName={`${selected.name} itinerary`} compact /></div>
          <ol className="mt-4 space-y-3">{days.map((item) => <li key={item.id}><DayCard day={item} tier={tier} /></li>)}</ol>
        </section>;
      })() : null}
      <div className="overflow-x-auto rounded-2xl border border-sand bg-white shadow-card">
        <table className="w-full min-w-[680px] text-left text-sm">
          <caption className="p-4 text-left font-heading text-xl text-earth">Price matrix, {SEASON_LABELS[season].name}, {TIER_COPY[tier].name}, USD per person</caption>
          <thead className="bg-forest text-white"><tr><th scope="col" className="p-3">Package</th>{sizes.map((value) => <th key={value} scope="col" className="p-3">{sizeLabels[value]}</th>)}</tr></thead>
          <tbody>{MERU_PACKAGES.map((pkg) => <tr key={pkg.slug} className="border-t border-sand"><th scope="row" className="p-3 font-semibold text-earth">{pkg.name}</th>{sizes.map((value) => <td key={value} className="whitespace-nowrap p-3 text-muted">${meruPrice(pkg.slug, tier, season, value).toLocaleString("en-US")}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="text-sm leading-6 text-muted">Prices are per person, based on the group size and season you choose, and are confirmed in your written quote.</p>
      <p className="text-sm text-muted">Prefer Kilimanjaro packages? <Link href="/kilimanjaro/private-climbs" className="font-semibold text-terracotta underline">Compare private climbs <ArrowRight aria-hidden="true" className="inline size-4" /></Link></p>
    </div>
  );
}
