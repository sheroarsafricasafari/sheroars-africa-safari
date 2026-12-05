import { safaris } from "@/data/safaris";
import { DAY_TRIP_PACKAGES } from "@/data/day-trip-packages";
import { lakeManyaraPackages } from "@/data/lake-manyara-packages";
import { tarangirePackages } from "@/data/tarangire-packages";
import {
  sampleDayTrips,
  sampleDestinations,
  sampleExperiences,
  sampleGuideArticles,
  sampleKilimanjaroPackages,
  sampleLodges,
  samplePackages,
  sampleParks,
  sampleRoutes,
  sampleZanzibarActivities,
  sampleZanzibarAreas,
} from "@/data/sampleData";
import type { KilimanjaroRoute } from "@/types/kilimanjaro-route";

export const guideArticles = sampleGuideArticles;
export const kilimanjaroPackages = sampleKilimanjaroPackages;
export const kilimanjaroRoutes = sampleRoutes;

export function getPackageBySlug(slug: string) {
  return safaris.find((item) => item.slug === slug);
}

export function getAllPackageSlugs() {
  return getAllPackageOptions().map(({ slug }) => ({ slug }));
}

export function getAllPackages() {
  return safaris;
}

export function getAllPackageOptions() {
  return [
    ...safaris.map(({ slug, title }) => ({ slug, title })),
    ...tarangirePackages.map(({ slug, name }) => ({ slug, title: name })),
    ...lakeManyaraPackages.map(({ slug, title }) => ({ slug, title })),
    ...DAY_TRIP_PACKAGES.map(({ slug, name }) => ({ slug, title: name })),
  ];
}

export function getRouteBySlug(slug: string): KilimanjaroRoute | undefined {
  return sampleRoutes.find((route) => route.slug === slug);
}

export function getRelated<T extends { slug: string }>(items: readonly T[], slugs: readonly string[]): T[] {
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  return slugs.flatMap((slug) => {
    const item = bySlug.get(slug);
    return item ? [item] : [];
  });
}

export const sampleData = {
  packages: samplePackages,
  destinations: sampleDestinations,
  parks: sampleParks,
  routes: sampleRoutes,
  kilimanjaroPackages,
  dayTrips: sampleDayTrips,
  zanzibarAreas: sampleZanzibarAreas,
  zanzibarActivities: sampleZanzibarActivities,
  experiences: sampleExperiences,
  lodges: sampleLodges,
  guideArticles,
};
