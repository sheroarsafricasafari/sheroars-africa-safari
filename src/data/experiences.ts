import { DAY_TRIP_PACKAGES } from "@/data/day-trip-packages";
import { lakeManyaraPackages } from "@/data/lake-manyara-packages";
import { ngorongoroPackages } from "@/data/ngorongoro-packages";
import { safaris } from "@/data/safaris";
import { serengetiPackages } from "@/data/serengeti-packages";
import { tarangirePackages } from "@/data/tarangire-packages";
import { ZANZIBAR_PACKAGES } from "@/data/zanzibar";

export const EXPERIENCES_LAST_REVIEWED = "December 2026";

export const EXPERIENCES = [
  {
    slug: "honeymoon-and-romance",
    title: "Honeymoon and romance",
    route: "/experiences/honeymoon-and-romance",
    published: true,
    blurb: "A private Tanzania safari with room for early wildlife drives, unhurried afternoons and a slower evening pace.",
    forWho: ["Couples and partners", "Honeymoons and anniversaries", "Bush and beach planners"],
    mood: "romance",
    heroTagline: "Dusk, open sky and time together.",
    featuredPackageSlugs: [
      "4-day-serengeti-romance-balloon-fly-in",
      "lake-manyara-overnight-escape",
      "zanzibar-honeymoon-escape",
      "manyara-and-ngorongoro-2-day-safari",
    ],
    keyFacts: ["Private safari options", "Serengeti and northern-circuit routes", "Zanzibar add-on planning"],
    seasonNote: "June to October is a popular dry period; January to March can suit southern Serengeti calving-season plans. Conditions vary.",
    relatedRoutes: ["/zanzibar/honeymoon", "/zanzibar/safari-and-beach", "/safaris/serengeti", "/safaris/ngorongoro"],
  },
  {
    slug: "family-safaris",
    title: "Family safaris",
    route: "/experiences/family-safaris",
    published: true,
    blurb: "Choose parks, drive lengths and stays around the ages, energy and interests of everyone travelling.",
    forWho: ["Families of every shape", "Multi-generational trips", "First-time safari travellers"],
    mood: "family",
    heroTagline: "A field guide for the whole family.",
    featuredPackageSlugs: [
      "tarangire-family-adventure-safari",
      "lake-manyara-adventure-culture-safari",
      "tarangire-lake-manyara-classic",
      "6-day-northern-serengeti-mara-river-safari",
    ],
    keyFacts: ["Flexible private 4x4", "Pacing by age and drive tolerance", "Room arrangements confirmed for each stay"],
    seasonNote: "School holidays can be busy. Shoulder periods may offer quieter travel, subject to weather and accommodation availability.",
    relatedRoutes: ["/day-trips", "/safaris/tarangire", "/safaris/lake-manyara", "/safaris/serengeti"],
  },
  {
    slug: "photography-safaris",
    title: "Photography safaris",
    route: "/experiences/photography-safaris",
    published: true,
    blurb: "Plan for changing light, responsible wildlife viewing and a vehicle setup that leaves room for camera gear.",
    forWho: ["Wildlife photographers", "Nature enthusiasts", "Partners travelling with photographers"],
    mood: "photography",
    heroTagline: "Plan your light, then your lens.",
    featuredPackageSlugs: [
      "serengeti-ndutu-calving-photography-safari",
      "serengeti-migration-photography-safari",
      "tarangire-silale-baobab-photography-safari",
    ],
    keyFacts: ["Maximum three guests per photographic vehicle", "Two guests recommended", "Groups of four or six use two vehicles"],
    seasonNote: "Ndutu is planned for high and peak periods around January to March; the northern migration package is peak season only, July to October.",
    relatedRoutes: ["/safaris/serengeti", "/safaris/ngorongoro", "/safaris/tarangire", "/safaris/lake-manyara"],
  },
] as const;

type ExperiencePackage =
  | (typeof safaris)[number]
  | (typeof ngorongoroPackages)[number]
  | (typeof tarangirePackages)[number]
  | (typeof lakeManyaraPackages)[number]
  | (typeof DAY_TRIP_PACKAGES)[number]
  | (typeof serengetiPackages)[number]
  | (typeof ZANZIBAR_PACKAGES)[number];

const packageCatalog: ExperiencePackage[] = [
  ...safaris,
  ...ngorongoroPackages,
  ...tarangirePackages,
  ...lakeManyaraPackages,
  ...DAY_TRIP_PACKAGES,
  ...serengetiPackages,
  ...ZANZIBAR_PACKAGES,
];

export function findPackage(slug: string): ExperiencePackage | null {
  return packageCatalog.find((item) => item.slug === slug) ?? null;
}

export function getExperienceFromPrice(slug: string): number | null {
  const item = findPackage(slug);
  if (!item) return null;

  if ("prices" in item) {
    const amounts = (["midRange", "luxury"] as const).flatMap((tier) =>
      (["low", "high"] as const).flatMap((season) =>
        Object.values(item.prices[tier][season]),
      ),
    );
    return Math.min(...amounts);
  }

  if ("pricing" in item && item.pricing && "priceFrom" in item.pricing) {
    return item.pricing.priceFrom;
  }

  if ("priceFrom" in item && item.priceFrom !== null) {
    return item.priceFrom;
  }

  return null;
}

export function getExperiencePackageCard(slug: string) {
  const item = findPackage(slug);
  if (!item) return null;

  const title = "title" in item ? item.title : item.name;
  const summary = "summary" in item ? item.summary : item.hook;
  const days = "durationDays" in item ? item.durationDays : item.days;
  const places: string[] = ("destinations" in item
    ? item.destinations
    : "parks" in item
      ? item.parks
      : "coastFocus" in item && typeof item.coastFocus === "string"
        ? [item.coastFocus]
        : []) ?? [];
  const href = "prices" in item
    ? `/zanzibar/packages#${item.slug}`
    : "regions" in item
      ? `/safaris/serengeti/packages/${item.slug}`
      : `/safaris/packages/${item.slug}`;
  const image = "image" in item
    ? item.image
    : "cardImage" in item
      ? typeof item.cardImage === "string" ? item.cardImage : item.cardImage.src
      : "/images/safaris/hub/serengeti.jpeg";
  const imageAlt = "cardAlt" in item
    ? item.cardAlt
    : `${title} in ${places.join(", ")}`;

  return { slug, title, summary, days, places, href, image, imageAlt, from: getExperienceFromPrice(slug) };
}

export const MISSING_EXPERIENCE_PACKAGE_SLUGS = EXPERIENCES.flatMap((experience) =>
  experience.featuredPackageSlugs
    .filter((slug) => findPackage(slug) === null)
    .map((slug) => ({ experience: experience.slug, slug })),
);

export const photographyPackageListings = tarangirePackages
  .filter((item) => item.tags.includes("Photography") && item.parks.includes("Serengeti National Park"))
  .map((item) => ({
    slug: item.slug,
    title: item.name,
    days: item.days,
    parks: [...item.parks],
    summary: item.hook,
    highlight: item.tagline,
    image: item.cardImage,
    priceFrom: item.pricing.priceFrom,
    pace: item.pace,
    tags: [...item.tags],
    badge: "Photography",
    bestFor: [...item.bestFor],
  }));

const legacyExperienceImages = {
  "honeymoon-and-romance": "/images/Experiences/honeymoon.jpg",
  "family-safaris": "/images/Experiences/family.jpg",
  "photography-safaris": "/images/Experiences/photography.jpg",
} as const;

export const experiences = EXPERIENCES.map((experience) => ({
  title: experience.title,
  description: experience.blurb,
  href: experience.route,
  image: legacyExperienceImages[experience.slug],
}));
