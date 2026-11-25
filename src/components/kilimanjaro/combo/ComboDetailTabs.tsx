"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import AnimatedPrice from "@/components/kilimanjaro/route/AnimatedPrice";
import DayCard from "@/components/kilimanjaro/route/DayCard";
import Button from "@/components/ui/Button";
import ComboTimelineBar from "./ComboTimelineBar";
import { comboAddOnUsd, comboDays, comboPrice, type ComboPackage } from "@/data/kilimanjaro-combos";
import { PACKAGES, type GroupSize, type SeasonKey, type TierKey } from "@/data/kilimanjaro-packages";

const groupSizes: GroupSize[] = [1, 2, 4, 6];
const groupLabels: Record<GroupSize, string> = { 1: "Solo", 2: "2 travellers", 4: "4 travellers", 6: "6 travellers" };

export default function ComboDetailTabs({ combos, addOnIncluded, addOnExcluded }: {
  combos: ComboPackage[];
  addOnIncluded: string[];
  addOnExcluded: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const params = new URLSearchParams(query);
  const defaultCombo = combos.find((item) => item.slug === params.get("combo")) ?? combos[0];
  const [selectedSlug, setSelectedSlug] = useState(defaultCombo?.slug ?? "");
  const [tier, setTier] = useState<TierKey>(params.get("tier") === "luxury" ? "luxury" : "midRange");
  const [season, setSeason] = useState<SeasonKey>(params.get("season") === "green" ? "green" : "peak");
  const requestedSize = Number(params.get("size"));
  const [size, setSize] = useState<GroupSize>(groupSizes.includes(requestedSize as GroupSize) ? requestedSize as GroupSize : 2);
  const selected = combos.find((item) => item.slug === selectedSlug) ?? combos[0];
  if (!selected) return null;

  const updateQuery = (key: string, value: string) => {
    const next = new URLSearchParams(query);
    if ((key === "combo" && value === combos[0]?.slug) || (key === "tier" && value === "midRange") || (key === "season" && value === "peak") || (key === "size" && value === "2")) next.delete(key);
    else next.set(key, value);
    router.replace(next.size ? `${pathname}?${next.toString()}#${selected.slug}` : `${pathname}#${selected.slug}`, { scroll: false });
  };
  const selectCombo = (slug: string) => {
    setSelectedSlug(slug);
    const next = new URLSearchParams(query);
    if (slug === combos[0]?.slug) next.delete("combo");
    else next.set("combo", slug);
    router.replace(next.size ? `${pathname}?${next.toString()}#${slug}` : `${pathname}#${slug}`, { scroll: false });
  };
  const changeTier = (value: TierKey) => { setTier(value); updateQuery("tier", value); };
  const changeSeason = (value: SeasonKey) => { setSeason(value); updateQuery("season", value); };
  const changeSize = (value: GroupSize) => { setSize(value); updateQuery("size", String(value)); };

  const price = comboPrice(selected.slug, tier, season, size);
  const climbPackage = PACKAGES.find((item) => item.slug === selected.climbSlug);
  if (!climbPackage) throw new Error(`Unknown Kilimanjaro climb package: ${selected.climbSlug}`);
  const climbPrice = climbPackage.pricing[tier][season][size];
  const addOnPrice = comboAddOnUsd(selected.slug, tier, season, size);
  const days = comboDays(selected.slug);
  const quoteHref = `/plan-your-safari?type=combo&combo=${selected.slug}&package=${selected.climbSlug}&tier=${tier}&size=${size}&season=${season}`;

  return (
    <div id={selected.slug} className="scroll-mt-32">
      <div role="tablist" aria-label={`${selected.kind === "safari" ? "Safari" : "Zanzibar"} trip packages`} className="flex gap-2 overflow-x-auto pb-2">
        {combos.map((combo) => <button key={combo.slug} type="button" role="tab" id={`combo-tab-${combo.slug}`} aria-selected={selectedSlug === combo.slug} aria-controls="combo-detail-panel" onClick={() => selectCombo(combo.slug)} className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold ${selectedSlug === combo.slug ? "border-forest bg-forest text-white" : "border-sand bg-white text-earth"}`}>{combo.name}</button>)}
      </div>
      <section id="combo-detail-panel" role="tabpanel" aria-labelledby={`combo-tab-${selected.slug}`} className="mt-5 rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
        <p className="text-eyebrow text-terracotta">{selected.kind === "safari" ? "CLIMB AND SAFARI" : "CLIMB AND ZANZIBAR"}</p>
        <h3 className="mt-2 font-heading text-3xl text-earth">{selected.name}</h3>
        <p className="mt-3 text-lg leading-7 text-earth">{selected.hook}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2"><p className="rounded-xl bg-sand/50 p-4 text-sm leading-6 text-muted"><strong className="text-earth">Best for:</strong> {selected.bestFor}</p><p className="rounded-xl bg-sand/50 p-4 text-sm leading-6 text-muted"><strong className="text-earth">Who this trip is for:</strong> {selected.whoFor}</p></div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <div className="rounded-2xl bg-forest p-5 text-white">
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="text-xs font-semibold text-cream/85">Tier<select value={tier} onChange={(event) => changeTier(event.target.value as TierKey)} className="mt-1 min-h-10 w-full rounded-lg bg-white px-2 text-earth"><option value="midRange">Mid-range</option><option value="luxury">Luxury</option></select></label>
              <label className="text-xs font-semibold text-cream/85">Season<select value={season} onChange={(event) => changeSeason(event.target.value as SeasonKey)} className="mt-1 min-h-10 w-full rounded-lg bg-white px-2 text-earth"><option value="peak">Peak</option><option value="green">Green</option></select></label>
              <label className="text-xs font-semibold text-cream/85">Travellers<select value={size} onChange={(event) => changeSize(Number(event.target.value) as GroupSize)} className="mt-1 min-h-10 w-full rounded-lg bg-white px-2 text-earth">{groupSizes.map((value) => <option key={value} value={value}>{groupLabels[value]}</option>)}</select></label>
            </div>
            <p className="mt-5 font-heading text-4xl"><AnimatedPrice value={price} /><span className="block font-body text-sm text-cream/75">per person</span></p>
            <p className="mt-2 text-xs text-cream/75">Prices are per person, based on the group size and season you choose, and are confirmed in your written quote.</p>
            <Button href={quoteHref} variant="light" className="mt-5">Request a quote</Button>
          </div>
          <div className="rounded-2xl border border-sand p-5">
            <h4 className="font-heading text-xl text-earth">Your price, explained</h4>
            <div role="img" className="mt-4 flex h-9 overflow-hidden rounded-full bg-sand" aria-label={`Price breakdown: climb ${climbPrice} dollars and extension ${addOnPrice} dollars per person`}>
              <span style={{ flexBasis: `${(climbPrice / price) * 100}%` }} className="flex items-center justify-center truncate bg-forest px-2 text-xs font-semibold text-white">Climb</span>
              <span style={{ flexBasis: `${(addOnPrice / price) * 100}%` }} className="flex items-center justify-center truncate bg-terracotta px-2 text-xs font-semibold text-white">Extension</span>
            </div>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3"><dt className="text-muted">Kilimanjaro climb</dt><dd className="font-semibold text-earth">${climbPrice.toLocaleString("en-US")}</dd></div>
              <div className="flex items-center justify-between gap-3"><dt className="text-muted">{selected.addOn}</dt><dd className="font-semibold text-earth">${addOnPrice.toLocaleString("en-US")}</dd></div>
              <div className="flex items-center justify-between gap-3 border-t border-sand pt-3"><dt className="font-semibold text-earth">Total per person</dt><dd className="font-semibold text-earth">${price.toLocaleString("en-US")}</dd></div>
            </dl>
          </div>
        </div>

        <details className="mt-6 rounded-2xl border border-sand p-4">
          <summary className="min-h-11 cursor-pointer font-semibold text-earth">Full price grid for all tiers, seasons and group sizes</summary>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">
              <thead><tr className="bg-sand text-left text-earth"><th scope="col" className="p-3">Tier</th><th scope="col" className="p-3">Season</th>{groupSizes.map((value) => <th key={value} scope="col" className="p-3">{groupLabels[value]}</th>)}</tr></thead>
              <tbody>{(["midRange", "luxury"] as TierKey[]).flatMap((tierKey) => (["peak", "green"] as SeasonKey[]).map((seasonKey) => <tr key={`${tierKey}-${seasonKey}`} className="border-t border-sand"><th scope="row" className="p-3 font-semibold text-earth">{tierKey === "midRange" ? "Mid-range" : "Luxury"}</th><td className="p-3 text-muted">{seasonKey === "peak" ? "Peak" : "Green"}</td>{groupSizes.map((groupSize) => <td key={groupSize} className="p-3 text-muted">${comboPrice(selected.slug, tierKey, seasonKey, groupSize).toLocaleString("en-US")}</td>)}</tr>))}</tbody>
            </table>
          </div>
        </details>

        <div className="mt-7">
          <h4 className="font-heading text-2xl text-earth">A {selected.totalDays}-day journey</h4>
          <ComboTimelineBar days={days} />
          <ol className="mt-5 space-y-3">
            {days.map((day) => <li key={`${selected.slug}-${day.day}`}>
              {"kind" in day && day.kind === "rest" ? <div className="my-4 rounded-full bg-gold/20 px-4 py-2 text-center text-sm font-semibold text-earth">Recovery day before your extension</div> : null}
              <DayCard day={day} tier={tier} />
            </li>)}
          </ol>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div><h4 className="font-heading text-xl text-earth">Trip highlights</h4><ul className="mt-3 space-y-2 text-sm leading-6 text-muted">{selected.highlights.map((item) => <li key={item} className="flex gap-2"><span className="text-terracotta">•</span>{item}</li>)}</ul></div>
          <div className="space-y-5"><div><h4 className="font-heading text-xl text-earth">What is included</h4><ul className="mt-3 space-y-2 text-sm leading-6 text-muted">{addOnIncluded.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h4 className="font-heading text-xl text-earth">What is not included</h4><ul className="mt-3 space-y-2 text-sm leading-6 text-muted">{addOnExcluded.map((item) => <li key={item}>{item}</li>)}</ul></div></div>
        </div>
        <Link href={quoteHref} className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta underline">Request a quote for this itinerary <ArrowRight aria-hidden="true" size={16} /></Link>
      </section>
    </div>
  );
}
