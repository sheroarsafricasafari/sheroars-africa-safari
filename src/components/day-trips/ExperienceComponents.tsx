import { Footprints, Shirt, Sun, Umbrella } from "lucide-react";

export function EffortMeter({
  level,
  label,
  text,
}: {
  level: number;
  label: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-sand bg-white p-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">{label}</p>
      <div className="mt-3 flex gap-2" aria-label={`Effort level ${level} out of 5`}>
        {[1, 2, 3, 4, 5].map((segment) => (
          <span key={segment} className={`h-2 flex-1 rounded-full ${segment <= level ? "bg-terracotta" : "bg-sand"}`} />
        ))}
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
    </div>
  );
}

export function WhatToWearGrid({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  const icons = [Shirt, Footprints, Sun, Umbrella];
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ title, text }, index) => {
        const Icon = icons[index % icons.length];
        return (
          <article key={title} className="rounded-2xl border border-sand bg-white p-5">
            <Icon aria-hidden="true" className="size-5 text-terracotta" />
            <h3 className="mt-3 font-heading text-lg text-earth">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
          </article>
        );
      })}
    </div>
  );
}

export function PackageCompare({
  packages,
}: {
  packages: { name: string; description: string; priceFrom: number; href: string }[];
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {packages.map((item) => (
        <article key={item.name} className="flex flex-col rounded-3xl border border-earth/10 bg-white p-6 shadow-sm">
          <h3 className="font-heading text-2xl text-earth">{item.name}</h3>
          <p className="mt-3 flex-1 leading-7 text-muted">{item.description}</p>
          <p className="mt-5 font-bold text-earth">From US${item.priceFrom.toLocaleString()} per person sharing</p>
          <a href={item.href} className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-terracotta px-5 text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-earth">
            Choose this
          </a>
        </article>
      ))}
    </div>
  );
}

export function HostEtiquette({ items }: { items: string[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2">
      {items.map((item, index) => (
        <li key={item} className="rounded-2xl border border-sand bg-white p-5">
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-terracotta text-sm font-bold text-white">{index + 1}</span>
          <p className="mt-3 text-sm leading-6 text-muted">{item}</p>
        </li>
      ))}
    </ol>
  );
}
