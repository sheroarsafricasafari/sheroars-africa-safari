import { PARK_FEES } from "@/data/kilimanjaro-permits";

const rows = [
  { label: "Conservation", before: PARK_FEES.preVat.conservationPerDay, after: PARK_FEES.conservationPerDay, unit: "per person, per day", why: "Park conservation and access" },
  { label: "Camping", before: PARK_FEES.preVat.campingPerNight, after: PARK_FEES.campingPerNight, unit: "per person, per night", why: "Camping-route accommodation fee" },
  { label: "Marangu hut", before: PARK_FEES.preVat.hutPerNight, after: PARK_FEES.hutPerNight, unit: "per person, per night", why: "Hut-route accommodation fee" },
  { label: "Rescue", before: PARK_FEES.preVat.rescue, after: PARK_FEES.rescue, unit: "per person, per climb", why: "Park rescue fee" },
];

export default function FeeTable() {
  return (
    <div className="not-prose overflow-x-auto rounded-2xl border border-sand bg-white shadow-card">
      <table className="w-full min-w-[720px] text-left text-sm">
        <caption className="p-4 text-left text-sm text-muted">Foreign adult fee examples from the published schedule, including 18 percent VAT.</caption>
        <thead className="bg-forest text-white"><tr><th scope="col" className="p-4">Fee</th><th scope="col" className="p-4">Before VAT</th><th scope="col" className="p-4">Including VAT</th><th scope="col" className="p-4">Basis</th><th scope="col" className="p-4">Purpose</th></tr></thead>
        <tbody>{rows.map((row) => <tr key={row.label} className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">{row.label}</th><td className="p-4 text-muted">${row.before.toFixed(2)}</td><td className="p-4 text-muted">${row.after.toFixed(2)}</td><td className="p-4 text-muted">{row.unit}</td><td className="p-4 text-muted">{row.why}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
