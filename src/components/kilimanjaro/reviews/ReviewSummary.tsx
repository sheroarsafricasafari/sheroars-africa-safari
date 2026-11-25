import type { Review } from "@/data/reviews";
import { reviewStats } from "@/data/reviews";

export default function ReviewSummary({ reviews }: { reviews: Review[] }) {
  const stats = reviewStats(reviews);
  if (!stats.count) return null;
  return (
    <section aria-label="Published review summary" className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="text-center sm:text-left">
          <p className="font-heading text-5xl text-earth">{stats.average.toFixed(1)}</p>
          <p role="img" className="mt-1 text-xl tracking-wide text-gold" aria-label={`${stats.average} average out of 5`}>{"★".repeat(Math.round(stats.average))}{"☆".repeat(5 - Math.round(stats.average))}</p>
          <p className="mt-1 text-sm text-muted">{stats.count} published {stats.count === 1 ? "review" : "reviews"}</p>
        </div>
        <div role="group" className="space-y-2" aria-label="Rating distribution">
          {[5, 4, 3, 2, 1].map((rating) => <div key={rating} className="grid grid-cols-[2.5rem_1fr_2rem] items-center gap-3 text-xs text-muted"><span>{rating} stars</span><div className="h-2 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-gold" style={{ width: `${(stats.distribution[rating as 1 | 2 | 3 | 4 | 5] / stats.count) * 100}%` }} /></div><span className="text-right">{stats.distribution[rating as 1 | 2 | 3 | 4 | 5]}</span></div>)}
        </div>
      </div>
      {Object.keys(stats.tags).length ? <ul aria-label="Review highlights" className="mt-5 flex flex-wrap gap-2 border-t border-sand pt-4">{Object.entries(stats.tags).sort((a, b) => b[1] - a[1]).map(([tag, count]) => <li key={tag} className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-earth">{tag.replaceAll("-", " ")} · {count}</li>)}</ul> : null}
    </section>
  );
}
