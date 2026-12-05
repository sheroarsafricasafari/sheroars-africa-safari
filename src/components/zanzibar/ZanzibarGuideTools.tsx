import Link from "next/link";
import type { ReactNode } from "react";
import { ZANZIBAR_CLIMATE } from "@/data/zanzibar";
import { LazySunPath } from "@/components/zanzibar/InteractivePanels";

export function BestMonthsRibbon({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-2xl border border-[var(--zn-saffron)]/50 bg-[var(--zn-saffron)]/15 px-5 py-4 text-sm leading-6 text-[var(--zn-ocean)]">
      <strong className="mr-2 uppercase tracking-wide">Best months:</strong>{children}
    </p>
  );
}

export function ClimateRibbon({ months }: { months: typeof ZANZIBAR_CLIMATE }) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-12" aria-label="Zanzibar month-by-month sea and rain guide">
      {months.map((item) => <div key={item.month} className="rounded-xl border border-[var(--zn-ocean)]/10 bg-white p-2 text-center">
        <p className="text-xs font-bold">{item.month.slice(0, 3)}</p>
        <p className="mt-1 text-[10px] capitalize text-[var(--zn-ocean)]/75">{item.sea}</p>
      </div>)}
    </div>
  );
}

export function IsItForMe({ greatIf, thinkTwiceIf }: { greatIf: string[]; thinkTwiceIf: string[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <section className="rounded-3xl border border-[var(--zn-lagoon-deep)]/20 bg-white p-6">
        <h3 className="text-xl">A good fit if</h3>
        <ul className="mt-4 space-y-3 text-sm leading-6">{greatIf.map((item) => <li key={item} className="border-l-2 border-[var(--zn-lagoon)] pl-3">{item}</li>)}</ul>
      </section>
      <section className="rounded-3xl border border-[var(--zn-clove)]/20 bg-[var(--zn-sand-deep)]/50 p-6">
        <h3 className="text-xl">Think twice if</h3>
        <ul className="mt-4 space-y-3 text-sm leading-6">{thinkTwiceIf.map((item) => <li key={item} className="border-l-2 border-[var(--zn-clove)]/50 pl-3">{item}</li>)}</ul>
      </section>
    </div>
  );
}

export function BookingReadyChecklist() {
  const checks = [
    "Ask for the total price and a written list of what it includes.",
    "Confirm the group size, boat type and pickup time.",
    "Check life jackets, flotation support and any included equipment.",
    "Ask how weather changes, cancellations and refunds are handled.",
    "Confirm any conservation fee, food, drinks and transfer costs.",
  ];
  return (
    <aside className="rounded-3xl border border-[var(--zn-lagoon-deep)]/20 bg-white p-6 shadow-sm" aria-labelledby="booking-checklist-heading">
      <h3 id="booking-checklist-heading" className="text-xl">Booking-ready checklist</h3>
      <p className="mt-2 text-sm leading-6">A clear answer to each question makes it easier to compare trips before you pay.</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">{checks.map((item) => <li key={item} className="flex gap-3 text-sm leading-6"><span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-[var(--zn-coral)]" />{item}</li>)}</ul>
    </aside>
  );
}

export function PairWith({ items }: { items: { title: string; text: string; href: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => <article key={item.href} className="rounded-2xl border border-[var(--zn-ocean)]/10 bg-white p-5">
        <h3 className="text-lg">{item.title}</h3>
        <p className="mt-2 text-sm leading-6">{item.text}</p>
        <Link href={item.href} className="mt-3 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">{`Explore ${item.title}`}</Link>
      </article>)}
    </div>
  );
}

export function SwahiliPhrases() {
  const phrases = [
    { phrase: "Pole pole", meaning: "Slowly, or take it easy." },
    { phrase: "Asante", meaning: "Thank you." },
    { phrase: "Tafadhali", meaning: "Please." },
  ];
  return (
    <aside className="rounded-3xl bg-[var(--zn-midnight)] p-6 text-white">
      <h3 className="text-xl text-white">A few useful Swahili words</h3>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3">{phrases.map((item) => <div key={item.phrase} className="rounded-xl border border-white/15 p-3">
        <dt className="font-bold text-[var(--zn-saffron)]">{item.phrase}</dt><dd className="mt-1 text-sm text-white/85">{item.meaning}</dd>
      </div>)}</dl>
    </aside>
  );
}

export function DiveHeroScene() {
  return (
    <div aria-hidden="true" className="zanzibar-dive-scene absolute inset-0 overflow-hidden">
      <div className="zanzibar-dive-surface absolute inset-x-0 top-[22%] h-10" />
      <div className="zanzibar-dive-surface-line absolute inset-x-0 top-[22%] h-px bg-white/80" />
      <span className="zanzibar-dive-bubble zanzibar-dive-bubble-one" />
      <span className="zanzibar-dive-bubble zanzibar-dive-bubble-two" />
      <span className="zanzibar-dive-bubble zanzibar-dive-bubble-three" />
      <svg viewBox="0 0 120 50" className="zanzibar-dive-fish zanzibar-dive-fish-one"><path d="M5 25c15-19 42-19 58 0-16 19-43 19-58 0Zm58 0 27-19v38L63 25Z" /></svg>
      <svg viewBox="0 0 120 50" className="zanzibar-dive-fish zanzibar-dive-fish-two"><path d="M5 25c15-19 42-19 58 0-16 19-43 19-58 0Zm58 0 27-19v38L63 25Z" /></svg>
      <svg viewBox="0 0 120 50" className="zanzibar-dive-fish zanzibar-dive-fish-three"><path d="M5 25c15-19 42-19 58 0-16 19-43 19-58 0Zm58 0 27-19v38L63 25Z" /></svg>
      <svg viewBox="0 0 120 50" className="zanzibar-dive-fish zanzibar-dive-fish-four"><path d="M5 25c15-19 42-19 58 0-16 19-43 19-58 0Zm58 0 27-19v38L63 25Z" /></svg>
      <svg viewBox="0 0 120 50" className="zanzibar-dive-fish zanzibar-dive-fish-five"><path d="M5 25c15-19 42-19 58 0-16 19-43 19-58 0Zm58 0 27-19v38L63 25Z" /></svg>
      <svg viewBox="0 0 120 50" className="zanzibar-dive-fish zanzibar-dive-fish-six"><path d="M5 25c15-19 42-19 58 0-16 19-43 19-58 0Zm58 0 27-19v38L63 25Z" /></svg>
      <svg viewBox="0 0 1200 170" className="absolute inset-x-0 bottom-0 h-36 w-full fill-white/30">
        <path d="M0 110c130-25 210-15 330 5 140 24 210-20 340-12 140 8 230 24 330 4 80-16 130-20 200-8v71H0Z" />
      </svg>
      <div className="absolute inset-0"><span className="zanzibar-dive-caustics" /></div>
    </div>
  );
}

export function SunsetHeroScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="zanzibar-sunset-stars absolute inset-0" />
      <LazySunPath className="h-full min-h-[82svh] rounded-none bg-transparent p-0 sm:p-0" />
      <svg viewBox="0 0 100 70" className="absolute inset-x-8 top-8 h-2/3 w-[calc(100%-4rem)] overflow-visible">
        <g className="zanzibar-sunset-reflection" fill="#fff3d4">
          <path d="M45 55h10v1H45z" /><path d="M43 58h14v1H43z" /><path d="M46 61h8v1h-8z" />
          <path d="M42 64h16v1H42z" /><path d="M45 67h10v1H45z" /><path d="M40 70h20v1H40z" />
          <path d="M44 73h12v1H44z" /><path d="M42 76h16v1H42z" />
        </g>
      </svg>
      <svg viewBox="0 0 180 110" className="zanzibar-sunset-boat absolute bottom-[18%] left-[12%] h-24 w-40 fill-[var(--zn-midnight)] sm:h-32 sm:w-52">
        <path d="M12 75h150l-20 20H39zM81 12v59H34zM87 18h59L88 67z" />
      </svg>
      <span className="zanzibar-sunset-water absolute inset-x-0 bottom-0 h-[34%]" />
    </div>
  );
}

export function SandbankHeroScene() {
  return (
    <div aria-hidden="true" className="zanzibar-sandbank-scene absolute inset-0 overflow-hidden">
      <div className="zanzibar-sandbank-water absolute inset-x-0 bottom-0 h-[48%]" />
      <div className="zanzibar-sandbank-bank absolute inset-x-[16%] bottom-[23%] h-[13%] rounded-[50%] bg-[#fff8e7]" />
      <svg viewBox="0 0 180 100" className="zanzibar-sandbank-boat absolute bottom-[27%] left-[12%] h-20 w-40 fill-[var(--zn-midnight)]">
        <path d="M12 70h145l-22 18H39zM81 8v58H34zM87 14h58L88 62z" />
      </svg>
      <svg viewBox="0 0 150 70" className="zanzibar-sandbank-bird zanzibar-sandbank-bird-one"><path d="M4 35q18-20 36 0 18-20 36 0 18-20 36 0" fill="none" stroke="white" strokeWidth="3" /></svg>
      <svg viewBox="0 0 150 70" className="zanzibar-sandbank-bird zanzibar-sandbank-bird-two"><path d="M4 35q18-20 36 0 18-20 36 0 18-20 36 0" fill="none" stroke="white" strokeWidth="3" /></svg>
      <svg viewBox="0 0 150 70" className="zanzibar-sandbank-bird zanzibar-sandbank-bird-three"><path d="M4 35q18-20 36 0 18-20 36 0 18-20 36 0" fill="none" stroke="white" strokeWidth="3" /></svg>
    </div>
  );
}

export function TurtleSilhouette() {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 70" className="zanzibar-turtle-cross absolute right-4 top-4 h-14 w-24 fill-[var(--zn-lagoon-deep)]/50">
      <path d="M34 14c10-8 29-8 39 0 7 6 8 17 2 24-10 12-33 12-43 0-6-7-5-18 2-24Zm-2 2-18-9 5 18m56-9 18-9-5 18M31 38 14 48l19 2m39-12 17 10-19 2M77 24l16 1 4 5-18 1" />
    </svg>
  );
}
