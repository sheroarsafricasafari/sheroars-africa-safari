"use client";

import Link from "next/link";
import type { Review } from "@/data/reviews";

const sourceNames: Record<Review["source"], string> = {
  direct: "Shared with us",
  google: "Google",
  tripadvisor: "Tripadvisor",
  email: "Email",
  whatsapp: "WhatsApp",
};

const tripNames: Record<Review["trip"], string> = {
  kilimanjaro: "Kilimanjaro",
  meru: "Mount Meru",
  safari: "Safari",
  zanzibar: "Zanzibar",
  combo: "Combination trip",
};

function routeHref(route: string) {
  const allowed = ["machame", "lemosho", "marangu", "rongai", "northern-circuit", "umbwe"];
  return allowed.includes(route) ? `/kilimanjaro/routes/${route}` : undefined;
}

export default function ReviewCard({ review }: { review: Review }) {
  const routeLink = review.route ? routeHref(review.route) : undefined;
  const [year, month] = review.month.split("-");
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const monthIndex = Number(month) - 1;
  const dateLabel = monthNames[monthIndex] ? `${monthNames[monthIndex]} ${year}` : review.month;
  return (
    <article className="flex h-full flex-col rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-heading text-xl text-earth">{review.title || `${tripNames[review.trip]} experience`}</h3>
          <p className="mt-1 text-sm text-muted">{review.name}{review.country ? ` · ${review.country}` : ""}</p>
        </div>
        <span role="img" aria-label={`${review.rating} out of 5 stars`} className="shrink-0 text-lg tracking-wide text-gold">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
      </div>
      <p className="mt-4 flex-1 whitespace-pre-line text-sm leading-7 text-muted">{review.body}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-earth">{tripNames[review.trip]}</span>
        {routeLink ? <Link href={routeLink} className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-earth underline">{review.route?.replaceAll("-", " ")}</Link> : review.route ? <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-earth">{review.route}</span> : null}
        {review.verified ? <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest">Verified booking</span> : null}
        {review.highlights?.map((tag) => <span key={tag} className="rounded-full border border-sand px-3 py-1 text-xs text-muted">{tag.replaceAll("-", " ")}</span>)}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-sand pt-4 text-xs text-muted">
        <time dateTime={`${review.month}-01`}>{dateLabel}</time>
        {review.sourceUrl ? <a href={review.sourceUrl} target="_blank" rel="noreferrer" className="font-semibold text-terracotta underline">Original on {sourceNames[review.source]}</a> : <span>{sourceNames[review.source]}</span>}
      </div>
    </article>
  );
}
