import { Suspense } from "react";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import FaqExplorer from "@/components/kilimanjaro/guide/FaqExplorer";
import { ALL_GUIDE_FAQS } from "@/data/kilimanjaro-guide";
import { buildFaqJsonLd } from "@/lib/seo";

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-cream">
      <JsonLd data={buildFaqJsonLd(ALL_GUIDE_FAQS)} />
      <header className="bg-forest px-5 pb-12 pt-32 text-white">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75"><Link href="/" className="underline underline-offset-4">Home</Link><span aria-hidden="true"> / </span><Link href="/kilimanjaro" className="underline underline-offset-4">Kilimanjaro</Link><span aria-hidden="true"> / FAQ</span></nav>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-gold">KILIMANJARO QUESTIONS, CLEAR ANSWERS</p>
          <h1 className="mt-3 max-w-4xl font-heading text-4xl text-white sm:text-5xl">Kilimanjaro FAQ</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/80">Search practical guidance on routes, costs, training, altitude, gear and life on the mountain. For personal medical questions, speak with a qualified clinician.</p>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-5 py-12 md:py-16">
        <Suspense fallback={<p className="rounded-2xl border border-sand bg-white p-6 text-muted">Loading questions...</p>}>
          <FaqExplorer items={ALL_GUIDE_FAQS} />
        </Suspense>
      </section>
    </main>
  );
}
