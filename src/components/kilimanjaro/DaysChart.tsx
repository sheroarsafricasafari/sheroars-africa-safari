"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SUCCESS_BY_DAYS } from "@/data/kilimanjaro";

type ChartPoint = { days: number; pct: number; label?: string };

export default function DaysChart({ data = SUCCESS_BY_DAYS }: { data?: readonly ChartPoint[] }) {
  const reduce = useReducedMotion();
  return (
    <div>
      <div className="space-y-5" aria-hidden="true">
        {data.map(({ days, pct, label }, index) => (
          <div key={days} className={`grid items-center gap-3 ${label ? "grid-cols-[4rem_minmax(0,1fr)_auto]" : "grid-cols-[4rem_minmax(0,1fr)]"}`}>
            <span className="text-sm font-semibold text-earth">{days} days</span>
            <div className="h-9 overflow-hidden rounded-full bg-sand">
              <motion.div className="flex h-full items-center justify-end rounded-full bg-forest px-3 text-sm font-bold text-white" initial={reduce ? false : { width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.2, ease: "easeOut", delay: reduce ? 0 : index * 0.12 }} style={reduce ? { width: `${pct}%` } : undefined}>
                {label ? null : `${pct}%`}
              </motion.div>
            </div>
            {label ? <span className="whitespace-nowrap text-xs font-semibold text-earth sm:text-sm">{label}</span> : null}
          </div>
        ))}
      </div>
      <table className="sr-only">
        <caption>Reported summit success by days on Kilimanjaro</caption>
        <thead><tr><th>Days on route</th><th>Reported summit success</th></tr></thead>
        <tbody>{data.map(({ days, pct, label }) => <tr key={days}><td>{days}</td><td>{label ?? `${pct}%`}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
