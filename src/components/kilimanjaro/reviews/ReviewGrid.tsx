"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Review } from "@/data/reviews";
import ReviewCard from "./ReviewCard";

const tripOptions: { value: Review["trip"] | "all"; label: string }[] = [
  { value: "all", label: "All trips" },
  { value: "kilimanjaro", label: "Kilimanjaro" },
  { value: "meru", label: "Mount Meru" },
  { value: "safari", label: "Safari" },
  { value: "zanzibar", label: "Zanzibar" },
  { value: "combo", label: "Combination trip" },
];

const routeOptions = ["machame", "lemosho", "marangu", "rongai", "northern-circuit", "umbwe"];
const ratings = ["all", "5", "4", "3", "2", "1"];

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (value: string) => void }) {
  return <label className="text-sm font-semibold text-earth">{label}<select value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-sand bg-white px-3"><option value="all">All</option>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>;
}

function ReviewFilters({ trip, route, rating, sort, onChange }: { trip: string; route: string; rating: string; sort: string; onChange: (key: string, value: string) => void }) {
  return (
    <div role="group" aria-label="Filter published reviews" className="grid gap-3 rounded-2xl border border-sand bg-sand/50 p-4 sm:grid-cols-2 lg:grid-cols-4">
      <FilterSelect label="Trip type" value={trip} options={tripOptions.filter((option) => option.value !== "all")} onChange={(value) => onChange("trip", value)} />
      <FilterSelect label="Kilimanjaro route" value={route} options={routeOptions.map((value) => ({ value, label: value.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ") }))} onChange={(value) => onChange("route", value)} />
      <FilterSelect label="Rating" value={rating} options={ratings.slice(1).map((value) => ({ value, label: `${value} stars` }))} onChange={(value) => onChange("rating", value)} />
      <FilterSelect label="Sort by" value={sort} options={[{ value: "newest", label: "Newest" }, { value: "highest", label: "Highest rated" }, { value: "lowest", label: "Lowest rated" }]} onChange={(value) => onChange("sort", value)} />
    </div>
  );
}

export default function ReviewGrid({ reviews }: { reviews: Review[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visibleCount, setVisibleCount] = useState(6);
  const current = {
    trip: tripOptions.some((option) => option.value === searchParams.get("trip")) ? searchParams.get("trip")! : "all",
    route: routeOptions.includes(searchParams.get("route") ?? "") ? searchParams.get("route")! : "all",
    rating: ratings.includes(searchParams.get("rating") ?? "") ? searchParams.get("rating")! : "all",
    sort: ["newest", "highest", "lowest"].includes(searchParams.get("sort") ?? "") ? searchParams.get("sort")! : "newest",
  };
  const changeFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all" || (key === "sort" && value === "newest")) params.delete(key);
    else params.set(key, value);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}#published-reviews` : `${pathname}#published-reviews`, { scroll: false });
    setVisibleCount(6);
  };
  const filtered = reviews.filter((review) =>
    (current.trip === "all" || review.trip === current.trip) &&
    (current.route === "all" || review.route === current.route) &&
    (current.rating === "all" || review.rating === Number(current.rating)),
  );
  filtered.sort((a, b) => {
    if (current.sort === "highest") return b.rating - a.rating || b.month.localeCompare(a.month);
    if (current.sort === "lowest") return a.rating - b.rating || b.month.localeCompare(a.month);
    return b.month.localeCompare(a.month);
  });
  if (!reviews.length) return <p className="rounded-2xl border border-sand bg-white p-5 text-sm leading-6 text-muted">We are collecting reviews from climbers. Be the first to share your experience.</p>;
  return (
    <div className="space-y-5">
      <ReviewFilters {...current} onChange={changeFilter} />
      {filtered.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.slice(0, visibleCount).map((review) => <ReviewCard key={review.id} review={review} />)}</div> : <p role="status" className="rounded-2xl border border-sand bg-white p-5 text-sm text-muted">No published reviews match these filters.</p>}
      {filtered.length > visibleCount ? <div className="text-center"><button type="button" onClick={() => setVisibleCount((count) => count + 6)} className="inline-flex min-h-11 items-center rounded-full border border-terracotta px-5 font-semibold text-terracotta">Show more reviews</button></div> : null}
    </div>
  );
}
