"use client";

import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { RENTAL_DEFAULT_IDS, RENTAL_ITEMS } from "@/data/kilimanjaro-rental";
import { submitInquiry, type SubmitResult } from "@/lib/forms/submitInquiry";

const apparelIds = new Set(["down", "rainjacket", "raintrousers", "mitts", "liners"]);
const subscribeToSearch = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};
const getSearchSnapshot = () => window.location.search;
const getServerSearchSnapshot = () => "";

function retailTotals(items: typeof RENTAL_ITEMS) {
  return items.reduce((sum, item) => ({
    low: sum.low + item.buyRangeUsd[0],
    high: sum.high + item.buyRangeUsd[1],
  }), { low: 0, high: 0 });
}

export default function RentalPlanner() {
  const search = useSyncExternalStore(subscribeToSearch, getSearchSnapshot, getServerSearchSnapshot);
  const requestedItems = useMemo(() => {
    const itemParam = new URLSearchParams(search).get("items");
    if (!itemParam) return [];
    return [...new Set(itemParam.split(",").filter((id) => RENTAL_ITEMS.some((item) => item.id === id)))];
  }, [search]);
  const defaultSelection = requestedItems.length ? requestedItems : RENTAL_DEFAULT_IDS;
  const [selectedOverride, setSelectedOverride] = useState<string[] | null>(null);
  const selected = selectedOverride ?? defaultSelection;
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [climbers, setClimbers] = useState(1);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consent, setConsent] = useState(false);
  const [filter, setFilter] = useState<"all" | "rent" | "own" | "either">("all");

  const selectedItems = useMemo(() => RENTAL_ITEMS.filter((item) => selected.includes(item.id)), [selected]);
  const total = selectedItems.reduce((sum, item) => sum + item.priceUsd, 0);
  const retail = retailTotals(selectedItems);
  const saving = { low: retail.low - total, high: retail.high - total };
  const partyTotal = total * climbers;
  const partyRetail = { low: retail.low * climbers, high: retail.high * climbers };
  const partySaving = { low: saving.low * climbers, high: saving.high * climbers };
  const filteredItems = RENTAL_ITEMS.filter((item) => {
    if (filter === "rent") return item.id !== "boots";
    if (filter === "own") return item.id === "boots";
    if (filter === "either") return ["liners", "bagliner", "pillow", "gaiters"].includes(item.id);
    return true;
  });

  function toggle(id: string) {
    setSelectedOverride(selected.includes(id) ? selected.filter((value) => value !== id) : [...selected, id]);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const startDate = String(formData.get("startDate") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();
    const sizeSummary = selectedItems.map((item) => `${item.name}: ${sizes[item.id] || "to be confirmed"}`).join("; ");
    const itemSummary = selectedItems.map((item) => item.name).join(", ");
    const message = [
      `Requested gear: ${itemSummary || "Please advise on suitable gear."}`,
      `Climbers: ${climbers}`,
      `Sizes: ${sizeSummary || "To be confirmed"}`,
      `Climb start date: ${startDate || "To be confirmed"}`,
      `Indicative rental total: $${partyTotal} for the party, before availability and fit confirmation.`,
      notes ? `Notes: ${notes}` : "",
    ].filter(Boolean).join("\n");

    setIsSubmitting(true);
    setResult(null);
    const response = await submitInquiry("rental", {
      name,
      email,
      phone,
      startDate,
      climbers,
      sizes: sizeSummary,
      notes,
      subject: "Kilimanjaro gear rental enquiry",
      message,
      consent,
      website: "",
    });
    setResult(response);
    setIsSubmitting(false);
  }

  return (
    <div className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <label htmlFor="rental-climbers" className="block text-sm font-semibold text-earth">Number of climbers: {climbers}</label>
          <input id="rental-climbers" type="range" min="1" max="6" step="1" value={climbers} onChange={(event) => setClimbers(Number(event.target.value))} className="mt-2 min-h-11 w-56 accent-terracotta" />
        </div>
        <div className="text-right">
          <p className="text-xs text-muted">Rental total per person, whole trip</p>
          <p className="font-heading text-2xl text-earth">${total}</p>
        </div>
      </div>
      <div className="kili-guide-print-hide mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter gear choices">
        {(["all", "rent", "own", "either"] as const).map((value) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={`min-h-10 rounded-full px-4 text-sm font-semibold capitalize ${filter === value ? "bg-forest text-white" : "border border-sand text-earth"}`}>{value}</button>
        ))}
      </div>
      <fieldset className="mt-4">
        <legend className="font-heading text-xl text-earth">Choose equipment to ask about</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {filteredItems.map((item) => (
            <label key={item.id} className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border border-sand p-3 text-sm text-earth">
              <input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggle(item.id)} className="mt-0.5 size-4 accent-terracotta" />
              <span className="flex-1">{item.name}<span className="ml-2 whitespace-nowrap text-muted">${item.priceUsd} indicative</span><span className="mt-1 block text-xs leading-5 text-muted">{item.note}</span></span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 grid gap-3 rounded-2xl bg-forest p-4 text-white sm:grid-cols-2">
        <p><span className="text-sm text-white/75">Indicative rental estimate, party</span><br /><strong className="font-heading text-2xl">${partyTotal}</strong></p>
        <p><span className="text-sm text-white/75">Typical retail price for the same items</span><br /><strong className="font-heading text-xl">${retail.low} to ${retail.high} per person</strong></p>
        <p className="text-sm leading-6 text-white/85 sm:col-span-2">Estimated purchase total for {climbers} climber{climbers === 1 ? "" : "s"}: ${partyRetail.low} to ${partyRetail.high}. These comparisons are indicative, and rental may not always be the lower-cost option.</p>
        <p className="text-sm leading-6 text-white/85 sm:col-span-2">Estimated difference versus buying for the party: ${partySaving.low} to ${partySaving.high}. Compare the exact item, condition and current price before deciding.</p>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">Indicative only. Your exact list and prices are confirmed when you book. Availability, sizes and fit are not guaranteed.</p>
      <h3 className="mt-7 font-heading text-2xl text-earth">Send a rental request</h3>
      <p className="mt-1 text-sm leading-6 text-muted">This is an enquiry only. No payment is collected here.</p>
      <form id="rental-request-form" onSubmit={(event) => void submit(event)} className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold text-earth">Name<input name="name" required minLength={2} autoComplete="name" className="min-h-11 rounded-xl border border-sand px-3 font-normal" /></label>
        <label className="grid gap-1.5 text-sm font-semibold text-earth">Email<input name="email" type="email" required autoComplete="email" className="min-h-11 rounded-xl border border-sand px-3 font-normal" /></label>
        <label className="grid gap-1.5 text-sm font-semibold text-earth">WhatsApp, optional<input name="phone" type="tel" autoComplete="tel" className="min-h-11 rounded-xl border border-sand px-3 font-normal" /></label>
        <label className="grid gap-1.5 text-sm font-semibold text-earth">Climb start date<input name="startDate" type="date" className="min-h-11 rounded-xl border border-sand px-3 font-normal" /></label>
        <fieldset className="rounded-xl border border-sand p-3 sm:col-span-2">
          <legend className="px-1 text-sm font-semibold text-earth">Sizes for selected items</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {selectedItems.map((item) => (
              <label key={item.id} className="grid gap-1 text-sm text-earth">
                {item.name}
                {item.id === "poles" ? <span className="text-xs text-muted">One size</span> : item.id === "boots" ? (
                  <input value={sizes[item.id] ?? ""} onChange={(event) => setSizes((current) => ({ ...current, [item.id]: event.target.value }))} placeholder="Your usual EU size" className="min-h-10 rounded-lg border border-sand px-3" />
                ) : apparelIds.has(item.id) ? (
                  <select value={sizes[item.id] ?? ""} onChange={(event) => setSizes((current) => ({ ...current, [item.id]: event.target.value }))} className="min-h-10 rounded-lg border border-sand px-3">
                    <option value="">Select a size</option><option>S</option><option>M</option><option>L</option><option>XL</option>
                  </select>
                ) : <span className="text-xs text-muted">Confirm size and fit with the supplier</span>}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="grid gap-1.5 text-sm font-semibold text-earth sm:col-span-2">Notes<textarea name="notes" rows={3} className="rounded-xl border border-sand p-3 font-normal" /></label>
        <label className="flex items-start gap-3 text-sm leading-5 text-muted sm:col-span-2"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required className="mt-0.5 size-4 accent-terracotta" />I agree to be contacted about this gear rental enquiry.</label>
        <button type="submit" disabled={isSubmitting || !consent} className="min-h-12 rounded-full bg-terracotta px-5 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2">{isSubmitting ? "Sending request..." : "Send rental enquiry"}</button>
      </form>
      {result?.status === "sent" ? <p role="status" className="mt-4 rounded-xl bg-forest/10 p-4 text-sm text-earth">Thank you. We will confirm what is available.</p> : null}
      {result?.status === "fallback" ? <div role="status" className="mt-4 rounded-xl bg-gold/15 p-4 text-sm text-earth"><p>The enquiry service is not configured on this site. Send your request using one of these options:</p><div className="mt-3 flex flex-wrap gap-3"><a href={result.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-terracotta underline">Continue with WhatsApp</a><a href={result.mailtoUrl} className="font-semibold text-terracotta underline">Send by email</a></div></div> : null}
      {result?.status === "error" ? <p role="alert" className="mt-4 text-sm text-red-700">{result.message}</p> : null}
    </div>
  );
}
