import type { RouteSlug } from "@/data/kilimanjaro-packages";

export type Review = {
  id: string;
  name: string;
  country?: string;
  trip: "kilimanjaro" | "meru" | "safari" | "zanzibar" | "combo";
  route?: RouteSlug;
  month: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title?: string;
  body: string;
  highlights?: ("guides" | "crew" | "food" | "camps" | "summit" | "safety" | "organisation" | "value" | "women-led")[];
  source: "direct" | "google" | "tripadvisor" | "email" | "whatsapp";
  sourceUrl?: string;
  verified: boolean;
  consent: true;
  photo?: string;
  featured?: boolean;
};

// TODO(REPLACE): the owner adds real reviews here, with the reviewer's written permission. Never write or edit the substance of a review. Never include a review that was not given by a real client.
export const REVIEWS: Review[] = [];

export function reviewStats(reviews: Review[]) {
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const tags: Record<string, number> = {};
  for (const review of reviews) {
    distribution[review.rating] += 1;
    for (const tag of review.highlights ?? []) tags[tag] = (tags[tag] ?? 0) + 1;
  }
  const count = reviews.length;
  const average = count ? Math.round((reviews.reduce((sum, review) => sum + review.rating, 0) / count) * 10) / 10 : 0;
  return { count, average, distribution, tags };
}
