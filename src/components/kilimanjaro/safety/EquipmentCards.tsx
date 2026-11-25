import { HeartPulse, Radio, Shield, Wind, Activity } from "lucide-react";
import { SAFETY_EQUIPMENT } from "@/data/safety";

const icons = { oximeter: Activity, oxygen: Wind, "first-aid": HeartPulse, stretcher: Shield, communication: Radio };

export default function EquipmentCards() {
  const items = SAFETY_EQUIPMENT.filter((item) => item.confirmed);
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) => {
    const Icon = icons[item.id];
    return <article key={item.id} className="rounded-2xl border border-sand bg-white p-5 shadow-card"><Icon aria-hidden="true" className="size-6 text-terracotta" /><h3 className="mt-3 font-heading text-xl text-earth">{item.name}</h3><p className="mt-2 text-sm leading-6 text-muted">{item.description}</p></article>;
  })}</div>;
}
