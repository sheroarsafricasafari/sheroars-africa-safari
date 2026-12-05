import { lakeManyaraPackages, type LakeManyaraPackage } from "@/data/lake-manyara-packages";
import { tarangirePackages } from "@/data/tarangire-packages";
import { DAY_TRIP_PACKAGES } from "@/data/day-trip-packages";
import type { TarangirePackage } from "@/types/tarangire-package";

export const DAY_TRIPS_LAST_REVIEWED = "December 2026";

export const DAY_TRIPS = [
  {
    slug: "ngorongoro-crater",
    title: "Ngorongoro Crater Day Trip",
    shortTitle: "Ngorongoro Crater",
    route: "/day-trips/ngorongoro-crater",
    packageSlug: "ngorongoro-crater-day-safari",
    published: true,
    parkSlug: "ngorongoro-conservation-area",
    // TODO(CONFIRM): verify road distance from Arusha, gate times and drive time before launch.
    driveFromArusha: "About 3 to 4 hours each way",
    tripLength: "About 12 to 14 hours door to door",
    startTime: "About 05:30 to 06:00",
    returnTime: "About 20:00 to 21:00",
    difficulty: "High",
    bestFor: ["First-time safari guests short on time", "Travellers comfortable with long drives", "Small groups sharing a private vehicle"],
    wildlifeHeadline: "Crater-floor wildlife across grassland, lake and forest habitats, with no sighting guaranteed.",
    priceFromRef: "ngorongoro-crater-day-safari",
    comparison: {
      // TODO(CONFIRM): verify distance and typical drive time for the launch-day route.
      distance: "About 180 km from Arusha, each way.",
      driveTime: "Allow about 3 to 4 hours each way, depending on stops and road conditions.",
      wildlife: "Look for zebra, wildebeest, gazelles, lions, buffalo and other wildlife.",
      activity: "A crater-floor game drive, with a picnic stop near the hippo pool.",
      crowds: "Popular viewpoints can be busy, while the drive between them feels more open.",
      tiring: "High",
    },
    cardSummary: "An early departure takes you from Arusha to the crater rim, then down to the grassland, lake and forest of the crater floor. It is an extraordinary range of habitats in one visit, balanced by a long road journey.",
    highlights: ["Crater rim viewpoints", "Picnic by the hippo pool", "A full crater-floor game drive"],
    image: "/images/safaris/hub/ngorongoro.jpeg",
    imageAlt: "The Ngorongoro highlands above a broad Tanzania safari landscape",
    clockStops: [
      { time: "05:30", title: "Arusha pick-up", description: "Leave early so there is time for the road journey and crater visit." },
      { time: "09:30", title: "Crater descent", description: "Pause at the rim before following the access road to the crater floor." },
      { time: "13:00", title: "Picnic stop", description: "Take a covered picnic lunch at the designated site near the hippo pool." },
      { time: "16:00", title: "Return drive", description: "Begin the journey back to Arusha after the crater visit." },
    ],
  },
  {
    slug: "lake-manyara",
    title: "Lake Manyara Day Safari",
    shortTitle: "Lake Manyara",
    route: "/day-trips/lake-manyara",
    packageSlug: "lake-manyara-day-safari",
    published: true,
    parkSlug: "lake-manyara-national-park",
    // TODO(CONFIRM): verify current distance and road time from the guest's Arusha pick-up point.
    driveFromArusha: "About 1.5 to 2 hours",
    tripLength: "About 9 to 11 hours door to door",
    startTime: "About 07:00 to 07:30",
    returnTime: "About 18:30",
    difficulty: "Low",
    bestFor: ["Families and first-time safari guests", "Birders and wildlife watchers", "Travellers looking for a varied but shorter day"],
    wildlifeHeadline: "Forest monkeys, elephants, hippos and seasonal lakeshore birds, with sightings varying by day.",
    priceFromRef: "lake-manyara-day-safari",
    comparison: {
      // TODO(CONFIRM): verify current distance and typical drive time before launch.
      distance: "About 126 km from Arusha to the park.",
      driveTime: "Allow about 1.5 to 2 hours each way, depending on traffic and stops.",
      wildlife: "Look for elephants, baboons, blue monkeys, hippos and seasonal waterbirds.",
      activity: "Forest and lakeshore game drives, with a picnic and optional village visit.",
      crowds: "The gate and popular picnic stops can be busy; the park has several different habitats.",
      tiring: "Low",
    },
    cardSummary: "A shorter drive from Arusha brings you to groundwater forest, open woodland and the changing lakeshore. The day can include a game drive, a picnic and the Mto wa Mbu village walk listed in the package.",
    highlights: ["Groundwater forest and primates", "Hippo Pool viewing stop", "Mto wa Mbu cultural walk"],
    image: "/images/lake-manyara/day-safari-hero.jpg",
    imageAlt: "Elephants move through the cool groundwater forest of Lake Manyara National Park",
    clockStops: [
      { time: "07:30", title: "Arusha pick-up", description: "Meet your guide and leave after the morning briefing." },
      { time: "09:30", title: "Forest game drive", description: "Enter the park and explore the groundwater forest by vehicle." },
      { time: "12:30", title: "Picnic lunch", description: "Take a break at a designated picnic site before the afternoon drive." },
      { time: "15:45", title: "Mto wa Mbu", description: "The existing package includes a guided village walk before the return drive." },
      { time: "18:30", title: "Arusha drop-off", description: "Return to your hotel after the village visit. Traffic and road conditions can affect arrival time." },
    ],
  },
  {
    slug: "tarangire",
    title: "Tarangire Day Safari",
    shortTitle: "Tarangire",
    route: "/safaris/packages/tarangire-day-safari",
    packageSlug: "tarangire-day-safari",
    published: true,
    parkSlug: "tarangire-national-park",
    // TODO(CONFIRM): verify route distance and drive times by road conditions before launch.
    driveFromArusha: "About 2.5 to 3 hours",
    tripLength: "About 12 hours door to door",
    startTime: "About 06:30 to 07:00",
    returnTime: "About 18:30 to 19:00",
    difficulty: "High",
    bestFor: ["Travellers with one available safari day", "Elephant and baobab country", "Kilimanjaro and cruise extensions"],
    wildlifeHeadline: "Elephants and other park wildlife, with seasonal differences and no guaranteed sightings.",
    priceFromRef: "tarangire-day-safari",
    comparison: {
      // TODO(CONFIRM): verify route distance and drive time before launch.
      distance: "About 140 km from Arusha to the park.",
      driveTime: "Allow about 2.5 to 3 hours each way, depending on road conditions.",
      wildlife: "Look for elephant herds, giraffe, zebra, buffalo and other wildlife.",
      activity: "A full-day game drive through baobab woodland and river country.",
      crowds: "The main river areas can attract more vehicles during the dry season.",
      tiring: "High",
    },
    cardSummary: "A full day among baobabs, river country and changing wildlife habitats begins with an early drive from Arusha. The existing Tarangire package includes a private 4x4, guide, picnic lunch and return to Arusha.",
    highlights: ["Baobab woodland", "Tarangire River game drive", "Picnic lunch in the park"],
    image: "/images/safaris/hub/tarangire.jpeg",
    imageAlt: "Elephants beneath baobab trees in Tarangire National Park",
    clockStops: [
      { time: "06:30", title: "Arusha pick-up", description: "Start early for the drive southwest toward Tarangire." },
      { time: "10:00", title: "Morning game drive", description: "Explore river country and baobab woodland with your guide." },
      { time: "13:00", title: "Picnic lunch", description: "Pause at the designated site before the afternoon drive." },
      { time: "16:00", title: "Return to Arusha", description: "Leave the park in the afternoon and head back to your hotel." },
    ],
  },
  {
    slug: "arusha-national-park",
    title: "Arusha National Park Day Trip",
    shortTitle: "Arusha National Park",
    route: "/day-trips/arusha-national-park",
    packageSlug: "arusha-national-park-day-trip",
    published: true,
    parkSlug: "arusha-national-park",
    // TODO(CONFIRM): verify current drive time from the guest's Arusha pick-up point.
    driveFromArusha: "About 45 minutes to 1 hour",
    tripLength: "About 7 to 9 hours door to door",
    startTime: "About 07:30 to 08:00",
    returnTime: "About 16:00 to 17:00",
    difficulty: "Medium",
    bestFor: ["Kilimanjaro climbers on a rest day", "Families and short-stay travellers", "Walkers and birders"],
    wildlifeHeadline: "Giraffe, buffalo, forest monkeys and birds, with wildlife sightings depending on conditions.",
    priceFromRef: "arusha-national-park-day-trip",
    comparison: {
      // TODO(CONFIRM): verify current drive time from Arusha and the selected gate.
      distance: "Close to Arusha, with the exact distance depending on the starting point.",
      driveTime: "Allow about 45 minutes to 1 hour each way, depending on traffic.",
      wildlife: "Look for giraffe, buffalo, colobus monkeys, hippos and waterbirds.",
      activity: "A game drive and a ranger-led walking safari; canoeing may be available separately.",
      crowds: "The park is generally quieter than the northern circuit's best-known destinations.",
      tiring: "Medium",
    },
    cardSummary: "A short drive from town reaches forest, crater viewpoints and the Momella Lakes. The package combines a game drive with a ranger-led walk, so guests experience the park both from the vehicle and on foot.",
    highlights: ["Ranger-led walking safari", "Ngurdoto Crater viewpoints", "Momella Lakes and forest"],
    image: "/images/day-trips/arusha-national-park.jpg",
    imageAlt: "Mount Meru rises above the forest and open landscape of Arusha National Park",
    clockStops: [
      { time: "07:30", title: "Arusha pick-up", description: "Meet the guide and take the short drive toward Mount Meru." },
      { time: "09:15", title: "Game drive", description: "Explore forest tracks and Ngurdoto Crater viewpoints by vehicle." },
      { time: "11:30", title: "Momella Lakes", description: "Pause by the lakes and look for hippos and waterbirds." },
      { time: "14:00", title: "Walking safari", description: "Walk with an armed ranger and follow the safety briefing." },
      { time: "16:00", title: "Return to Arusha", description: "Leave the park and travel back to your hotel. Traffic can affect arrival time." },
    ],
  },
] as const;

export type DayTripRecord = (typeof DAY_TRIPS)[number];
export type DayTripPackage = TarangirePackage | LakeManyaraPackage;

export function getDayTripPackage(slug: string): DayTripPackage | undefined {
  return DAY_TRIP_PACKAGES.find((item) => item.slug === slug)
    ?? tarangirePackages.find((item) => item.slug === slug)
    ?? lakeManyaraPackages.find((item) => item.slug === slug);
}

export function getDayTripItinerary(item: DayTripPackage) {
  return item.itinerary.map((day) => ({
    day: day.day,
    title: day.title,
    description: "story" in day ? day.story : day.activities.map((activity) => activity.text).join(" "),
    overnight: day.overnight,
    meals: [...day.meals],
    accommodation: day.overnight,
    activities: day.activities.map((activity) => ({ time: activity.time, text: activity.text })),
    image: { src: item.cardImage, alt: item.cardAlt },
  }));
}

export type DayTripCardData = {
  slug: string;
  title: string;
  route: string;
  packageSlug: string;
  summary: string;
  priceFrom: number;
  tripLength: string;
  driveFromArusha: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  itinerary: { day: number; title: string; activities: { time: string; text: string }[] }[];
};

export function getDayTripCards(): DayTripCardData[] {
  return DAY_TRIPS.filter((trip) => trip.published).map((trip) => {
    const item = getDayTripPackage(trip.packageSlug);
    if (!item) throw new Error(`Missing package data for published day trip "${trip.slug}" (${trip.packageSlug}).`);
    return {
      slug: trip.slug,
      title: trip.title,
      route: trip.route,
      packageSlug: trip.packageSlug,
      summary: trip.cardSummary,
      priceFrom: item.pricing.priceFrom,
      tripLength: trip.tripLength,
      driveFromArusha: trip.driveFromArusha,
      highlights: [...trip.highlights],
      image: trip.image,
      imageAlt: trip.imageAlt,
      itinerary: item.itinerary.map((day) => ({
        day: day.day,
        title: day.title,
        activities: day.activities.map((stop) => ({ time: stop.time, text: stop.text })),
      })),
    };
  });
}

export type DayTripPackageListing = {
  slug: string;
  title: string;
  days: number;
  parks: string[];
  summary: string;
  highlight: string;
  image: string;
  priceFrom: number;
  pace: string;
  tags: string[];
  badge: string;
  bestFor: string[];
};

export function getDayTripPackageListings(): DayTripPackageListing[] {
  return DAY_TRIPS.filter((trip) => trip.published).map((trip) => {
    const item = getDayTripPackage(trip.packageSlug);
    if (!item) throw new Error(`Missing package data for published day trip "${trip.slug}" (${trip.packageSlug}).`);
    return {
      slug: item.slug,
      title: item.name,
      days: item.days,
      parks: item.parks,
      summary: item.hook,
      highlight: item.tagline,
      image: item.cardImage,
      priceFrom: item.pricing.priceFrom,
      pace: item.pace,
      tags: [...item.tags],
      badge: "Day trip",
      bestFor: [...item.bestFor],
    };
  });
}

export const DAY_TRIP_SEASONS = {
  caption: "Indicative seasonal conditions for day trips in northern Tanzania",
  rows: [
    { label: "Ngorongoro", months: ["good", "good", "quiet", "quiet", "quiet", "good", "peak", "peak", "peak", "peak", "quiet", "good"] },
    { label: "Lake Manyara", months: ["good", "good", "quiet", "quiet", "quiet", "good", "peak", "peak", "peak", "peak", "quiet", "good"] },
    { label: "Tarangire", months: ["good", "good", "quiet", "quiet", "quiet", "good", "peak", "peak", "peak", "peak", "quiet", "good"] },
    { label: "Arusha National Park", months: ["good", "good", "quiet", "quiet", "quiet", "good", "peak", "peak", "peak", "peak", "quiet", "good"] },
  ],
  cards: [
    { range: "June to October", title: "Dry season", text: "Dry conditions can make wildlife easier to spot and views clearer. Tracks may still vary by park and weather.", icon: "sun" },
    { range: "January to February", title: "Clearer mornings", text: "Early starts can bring open views before cloud builds. Conditions and wildlife movement vary.", icon: "mountain" },
    { range: "March to May, November", title: "Green season", text: "Greener scenery and seasonal birdlife can be rewarding, while rain can make some tracks muddy.", icon: "leaf" },
    { range: "December", title: "Short showers", text: "Short showers may pass through. The lake levels and seasonal birdlife change from year to year.", icon: "bird" },
  ],
} as const;
