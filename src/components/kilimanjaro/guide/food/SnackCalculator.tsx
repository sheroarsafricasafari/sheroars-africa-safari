"use client";

import { useMemo, useState } from "react";
import { SNACK_TYPES } from "@/data/kilimanjaro-food";
import PrintSectionButton from "../PrintSectionButton";

const levels = [
  { label: "I snack lightly", factor: 1 },
  { label: "I snack normally", factor: 1.25 },
  { label: "I snack a lot", factor: 1.5 },
] as const;
const initialTypes = new Set(["Energy bars", "Trail mix", "Dried fruit", "Gummies"]);

export default function SnackCalculator() {
  const [days, setDays] = useState(7);
  const [level, setLevel] = useState(1);
  const [selected, setSelected] = useState<string[]>([...initialTypes]);
  const factor = levels[level].factor;
  const quantities = useMemo(() => selected.map((type) => ({ type, quantity: Math.ceil(days * factor) })), [days, factor, selected]);
  const total = quantities.reduce((sum, item) => sum + item.quantity, 0);

  function toggle(type: string) {
    setSelected((current) => current.includes(type) ? current.filter((value) => value !== type) : [...current, type]);
  }

  return (
    <section className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="kili-guide-print-hide flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-heading text-2xl text-earth">Build a snack shopping list</h3>
        <PrintSectionButton target="snack-list">Print list</PrintSectionButton>
      </div>
      <div className="kili-guide-print-hide mt-5 grid gap-5 md:grid-cols-2">
        <label className="text-sm font-semibold text-earth">Days on the mountain: {days}
          <input type="range" min="5" max="10" value={days} onChange={(event) => setDays(Number(event.target.value))} className="mt-2 block min-h-11 w-full accent-terracotta" />
        </label>
        <label className="text-sm font-semibold text-earth">Snacking level
          <select value={level} onChange={(event) => setLevel(Number(event.target.value))} className="mt-2 min-h-11 w-full rounded-xl border border-sand bg-white px-3">
            {levels.map((item, index) => <option key={item.label} value={index}>{item.label}</option>)}
          </select>
        </label>
      </div>
      <fieldset className="kili-guide-print-hide mt-4">
        <legend className="text-sm font-semibold text-earth">Choose snack types</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {SNACK_TYPES.map((type) => <label key={type} className="flex min-h-11 items-center gap-3 rounded-xl border border-sand px-3 text-sm text-earth"><input type="checkbox" checked={selected.includes(type)} onChange={() => toggle(type)} className="size-4 accent-terracotta" />{type}</label>)}
        </div>
      </fieldset>
      <div id="snack-list" data-printable="snack-list" className="mt-5 rounded-2xl bg-cream/60 p-5">
        <h4 className="font-heading text-xl text-earth">Your list · {days} days</h4>
        {quantities.length ? <ul className="mt-3 grid gap-2 sm:grid-cols-2">{quantities.map(({ type, quantity }) => <li key={type} className="flex justify-between gap-4 border-b border-sand py-2 text-sm"><span>{type}</span><strong>{quantity}</strong></li>)}</ul> : <p className="mt-3 text-sm text-muted">Choose at least one snack type to build your list.</p>}
        <p className="mt-3 text-sm font-semibold text-earth">Total items: {total}</p>
        <p className="mt-2 text-xs leading-5 text-muted">Chocolate freezes on summit night; add cookies, gummies or gels.</p>
      </div>
    </section>
  );
}
