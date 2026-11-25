"use client";

import { useState } from "react";
import PrintSectionButton from "../PrintSectionButton";
import { TIP_RATES, type TipCrewCounts, type TipRole, type TipTier } from "@/lib/tips";

const roles: TipRole[] = ["leadGuides", "assistantGuides", "cooks", "porters", "waiters", "summitPorters", "toiletPorters"];

export default function TipSheet({ crew, tier }: { crew: TipCrewCounts; tier: TipTier }) {
  const [rows, setRows] = useState<{ role: TipRole; name: string }[]>(() =>
    Array.from({ length: 10 }, () => ({ role: "porters", name: "" })),
  );
  const [hasFilledRoles, setHasFilledRoles] = useState(false);

  function fillRoles() {
    setRows(roles.flatMap((role) => Array.from({ length: crew[role] }, () => ({ role, name: "" }))));
    setHasFilledRoles(true);
  }

  function updateName(index: number, name: string) {
    setRows((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, name } : row));
  }

  return (
    <section className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="kili-guide-print-hide flex flex-wrap items-center justify-between gap-3">
        <div><h3 className="font-heading text-2xl text-earth">Tip distribution sheet</h3><p className="mt-1 text-sm text-muted">Names and signatures stay blank for your group to complete.</p></div>
        <div className="flex gap-2"><button type="button" onClick={fillRoles} className="min-h-11 rounded-full bg-forest px-4 text-sm font-semibold text-white">Fill roles from calculator</button><PrintSectionButton target="tip-sheet">Print sheet</PrintSectionButton></div>
      </div>
      <div data-printable="tip-sheet" className="mt-4">
        <p className="mb-3 text-xs text-muted">Crew model: {tier === "midRange" ? "Mid-range" : "Luxury"}</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] border-collapse text-left text-sm">
            <thead className="bg-forest text-white"><tr>{["Name", "Role", "Days", "Amount", "Signature"].map((item) => <th key={item} scope="col" className="p-3">{item}</th>)}</tr></thead>
            <tbody>{rows.map((row, index) => <tr key={`${row.role}-${index}`} className="border-t border-sand"><td className="p-2"><input aria-label={`Crew member ${index + 1} name`} value={row.name} onChange={(event) => updateName(index, event.target.value)} className="min-h-10 w-full bg-transparent" /></td><td className="p-3">{hasFilledRoles ? TIP_RATES[row.role].label : "\u00a0"}</td><td className="p-3">&nbsp;</td><td className="p-3">&nbsp;</td><td className="p-3">&nbsp;</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
