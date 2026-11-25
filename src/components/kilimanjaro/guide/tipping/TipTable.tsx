import Link from "next/link";
import { TIP_RATES, type TipRole } from "@/lib/tips";

const guidance: { role: TipRole; description: string }[] = [
  { role: "leadGuides", description: "Leads the route, supports the group and makes day-to-day safety decisions." },
  { role: "assistantGuides", description: "Supports the lead guide and climbers across the route and camp routine." },
  { role: "cooks", description: "Prepares the crew and climbers' meals on the mountain." },
  { role: "porters", description: "Carry group equipment and supplies between camps." },
];

export default function TipTable() {
  return (
    <div className="not-prose">
      <div className="overflow-x-auto rounded-2xl border border-sand bg-white shadow-card">
        <table className="w-full min-w-[700px] text-left text-sm">
          <caption className="p-4 text-left text-sm text-muted">Guideline amount in USD per crew member, per day, for the whole group to share.</caption>
          <thead className="bg-forest text-white"><tr><th scope="col" className="p-4">Role</th><th scope="col" className="p-4">Guideline range</th><th scope="col" className="p-4">What they do</th></tr></thead>
          <tbody>{guidance.map(({ role, description }) => {
            const rate = TIP_RATES[role];
            return <tr key={role} className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">{rate.label}</th><td className="whitespace-nowrap p-4 text-earth">${rate.low} to ${rate.high}</td><td className="p-4 leading-6 text-muted">{description}</td></tr>;
          })}</tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">These are widely used guideline ranges, not a rule. Tip what feels right for the service you received. Waiter, summit and toilet porters should receive extra. <Link href="/kilimanjaro/guides-and-porters" className="font-semibold text-terracotta underline">Learn about crew roles</Link>.</p>
    </div>
  );
}
