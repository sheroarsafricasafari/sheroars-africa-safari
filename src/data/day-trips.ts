import { lakeManyaraPackages, type LakeManyaraPackage } from "@/data/lake-manyara-packages";
import { tarangirePackages } from "@/data/tarangire-packages";
import { DAY_TRIP_PACKAGES } from "@/data/day-trip-packages";
import type { TarangirePackage } from "@/types/tarangire-package";

export const DAY_TRIPS_LAST_REVIEWED = "December 2026";

export const DAY_TRIPS = [
  {
    slug: "ngorongoro-crater",
    kind: "wildlife",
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
    kind: "wildlife",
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
    kind: "wildlife",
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
    kind: "nature",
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
  {
    slug: "materuni-waterfalls-and-coffee",
    kind: "nature-culture",
    title: "Materuni Waterfall and Coffee Tour",
    shortTitle: "Materuni",
    route: "/day-trips/materuni-waterfalls-and-coffee",
    packageSlug: "materuni-waterfall-and-coffee-half-day",
    published: true,
    parkSlug: "materuni-village",
    // TODO(CONFIRM): verify the waterfall trail, driving time and waterfall height before launch.
    driveFromArusha: "Arusha transfer supplement",
    tripLength: "About 6 to 7 hours door to door",
    startTime: "About 07:30",
    returnTime: "About 15:30 to 16:30",
    difficulty: "Medium",
    bestFor: ["Active families", "Coffee lovers", "Kilimanjaro rest days"],
    wildlifeHeadline: "Forest plants, birds and farming plots rather than a wildlife safari.",
    priceFromRef: "materuni-waterfall-and-coffee-half-day",
    comparison: {
      distance: "Materuni is near Moshi on the lower slopes of Kilimanjaro.",
      driveTime: "Arusha transfers take longer; Moshi transfers are shorter.",
      wildlife: "Birds and forest plants around the waterfall; livestock and farming plots in the village.",
      activity: "A waterfall hike, coffee-making and a village meal.",
      crowds: "The pace depends on trail conditions and village arrangements.",
      tiring: "Medium",
    },
    cardSummary: "Walk through banana and coffee plots below Kilimanjaro, reach a waterfall and take part in a village coffee ceremony. Moshi and Arusha pick-up options are priced separately.",
    highlights: ["Waterfall hike", "Chagga coffee ceremony", "Banana and coffee plots"],
    image: "/images/day-trips/materuni-waterfalls.jpg",
    imageAlt: "Green Materuni slopes and a waterfall below Kilimanjaro",
    clockStops: [
      { time: "07:30", title: "Moshi or Arusha pick-up", description: "The start time is earlier for guests travelling from Arusha." },
      { time: "09:15", title: "Village briefing", description: "Meet the local guide and walk through the farming plots." },
      { time: "09:45", title: "Waterfall hike", description: "Follow the steep, uneven trail at a pace suited to the group." },
      { time: "11:45", title: "Coffee ceremony", description: "Husk, roast, pound and brew coffee before lunch." },
    ],
  },
  {
    slug: "lake-duluti-canoeing",
    kind: "nature",
    title: "Lake Duluti Canoeing",
    shortTitle: "Lake Duluti",
    route: "/day-trips/lake-duluti-canoeing",
    packageSlug: "lake-duluti-canoe-and-forest-walk",
    published: true,
    parkSlug: "lake-duluti",
    // TODO(CONFIRM): verify the lake's protected status and exact local transfer time.
    driveFromArusha: "A short drive from central Arusha",
    tripLength: "Half day, about 4 to 5 hours",
    startTime: "About 08:30",
    returnTime: "About 14:00 to 15:00",
    difficulty: "Low",
    bestFor: ["Families", "Birders", "Couples", "Gentle rest days"],
    wildlifeHeadline: "Forest birds, monkeys and butterflies around a calm crater lake.",
    priceFromRef: "lake-duluti-canoe-and-forest-walk",
    comparison: {
      distance: "Lake Duluti is on the eastern edge of Arusha.",
      driveTime: "A short drive from central Arusha.",
      wildlife: "Look for kingfishers, herons, monkeys and butterflies.",
      activity: "A guided canoe paddle and shaded forest walk.",
      crowds: "Usually quieter early in the morning.",
      tiring: "Low",
    },
    cardSummary: "A quiet lake outing close to Arusha combines a canoe with a guide, birdwatching and a shaded forest walk. It is a gentle experience, not a big wildlife safari.",
    highlights: ["Calm canoe paddle", "Forest birds and monkeys", "Shaded walking"],
    image: "/images/day-trips/lake-duluti.jpg",
    imageAlt: "Forest reflected in the still water of Lake Duluti",
    clockStops: [
      { time: "08:30", title: "Arusha pick-up", description: "Meet the guide for the short transfer to the lake." },
      { time: "09:30", title: "Canoe paddle", description: "Paddle along the forest edge with a guide nearby." },
      { time: "11:00", title: "Forest walk", description: "Walk on the shore and look for birds and monkeys." },
      { time: "13:30", title: "Return to Arusha", description: "Leave after lunch and free time." },
    ],
  },
  {
    slug: "maasai-boma-cultural-tour",
    kind: "culture",
    title: "Maasai Boma Cultural Tour",
    shortTitle: "Maasai Boma",
    route: "/day-trips/maasai-boma-cultural-tour",
    packageSlug: "maasai-boma-cultural-visit",
    published: true,
    parkSlug: "maasai-boma-near-arusha",
    // TODO(CONFIRM): verify the actual host area and host arrangement before publishing.
    driveFromArusha: "Countryside location near Arusha",
    tripLength: "Half day, about 3 to 4 hours",
    startTime: "About 08:30",
    returnTime: "About 14:30 to 15:30",
    difficulty: "Low",
    bestFor: ["Curious, respectful travellers", "Small families", "Cultural interest"],
    wildlifeHeadline: "Livestock and grazing landscapes, with the visit focused on people and daily life.",
    priceFromRef: "maasai-boma-cultural-visit",
    comparison: {
      distance: "The exact countryside location depends on the host arrangement.",
      driveTime: "Allow roughly one hour to the visit area, subject to confirmation.",
      wildlife: "Look at livestock and the wider grazing landscape, not staged wildlife encounters.",
      activity: "A hosted homestead visit, craft moment and respectful conversation.",
      crowds: "Small groups and advance arrangements keep the visit measured.",
      tiring: "Low",
    },
    cardSummary: "Meet a Maasai host family by advance arrangement and learn about the boma, livestock, craft and daily life. Photo rules and the fee are explained before the visit.",
    highlights: ["Small-group homestead visit", "Conversation with a local guide", "Clear photo and purchase rules"],
    image: "/images/day-trips/maasai-boma.jpg",
    imageAlt: "Red earth and an open Maasai grazing landscape near Arusha",
    clockStops: [
      { time: "08:30", title: "Arusha pick-up", description: "Meet the guide and hear the practical etiquette briefing." },
      { time: "10:00", title: "Host welcome", description: "Repeat the fee and photo rules before entering the boma." },
      { time: "10:30", title: "Homestead visit", description: "Talk about housing, livestock and daily life." },
      { time: "12:45", title: "Return to Arusha", description: "Leave after the agreed craft, conversation and farewell." },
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
  kind: "wildlife" | "nature" | "culture" | "nature-culture";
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
      kind: trip.kind,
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
