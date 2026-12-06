import { safaris } from "@/data/safaris";
import { serengetiPackages } from "@/data/serengeti-packages";
import { ngorongoroPackages } from "@/data/ngorongoro-packages";
import { tarangirePackages } from "@/data/tarangire-packages";
import { lakeManyaraPackages } from "@/data/lake-manyara-packages";
import { DAY_TRIP_PACKAGES } from "@/data/day-trip-packages";
import { DAY_TRIPS } from "@/data/day-trips";
import { EXPERIENCES } from "@/data/experiences";

export type RouteDefinition = {
  path: string;
  title: string;
  section: string;
};

const staticPaths = [
  "/", "/about", "/team", "/why-she-roars", "/giving-back", "/testimonials", "/gallery",
  "/safaris", "/tanzania-safari", "/safaris/packages", "/safaris/lake-manyara", "/safaris/ngorongoro",
  "/safaris/ngorongoro/crater", "/safaris/ngorongoro/highlands-empakaai",
  "/safaris/ngorongoro/maasai-cultural-visit", "/safaris/ngorongoro/olduvai-gorge",
  "/safaris/ngorongoro/where-to-stay", "/safaris/serengeti", "/safaris/serengeti/central-seronera",
  "/safaris/serengeti/great-migration", "/safaris/serengeti/hot-air-balloon",
  "/safaris/serengeti/northern-serengeti", "/safaris/serengeti/southern-ndutu",
  "/safaris/serengeti/western-corridor", "/safaris/serengeti/where-to-stay",
  "/safaris/serengeti/packages",
  "/safaris/tarangire", "/safaris/tarangire/elephants-and-baobabs", "/safaris/tarangire/where-to-stay",
  "/kilimanjaro", "/kilimanjaro/climb-and-safari", "/kilimanjaro/climb-and-zanzibar",
  "/kilimanjaro/faq", "/kilimanjaro/group-departures", "/kilimanjaro/guide",
  "/kilimanjaro/guide/altitude-sickness", "/kilimanjaro/guide/best-time-to-climb",
  "/kilimanjaro/guide/cost-of-climbing-kilimanjaro", "/kilimanjaro/guide/food-and-camping",
  "/kilimanjaro/guide/gear-rental", "/kilimanjaro/guide/how-hard-is-kilimanjaro",
  "/kilimanjaro/guide/packing-list", "/kilimanjaro/guide/permits-park-fees-and-visas",
  "/kilimanjaro/guide/success-rates", "/kilimanjaro/guide/summit-night-uhuru-peak",
  "/kilimanjaro/guide/tipping-guide", "/kilimanjaro/guide/training-and-fitness",
  "/kilimanjaro/guide/women-on-kilimanjaro", "/kilimanjaro/guides-and-porters",
  "/kilimanjaro/mount-meru", "/kilimanjaro/packages", "/kilimanjaro/private-climbs",
  "/kilimanjaro/reviews", "/kilimanjaro/routes", "/kilimanjaro/routes/lemosho",
  "/kilimanjaro/routes/machame", "/kilimanjaro/routes/marangu", "/kilimanjaro/routes/northern-circuit",
  "/kilimanjaro/routes/rongai", "/kilimanjaro/routes/shira", "/kilimanjaro/routes/umbwe",
  "/kilimanjaro/safety", "/zanzibar", "/zanzibar/activities", "/zanzibar/activities/jozani-forest",
  "/zanzibar/activities/prison-island", "/zanzibar/activities/safari-blue",
  "/zanzibar/activities/snorkeling-mnemba-atoll", "/zanzibar/activities/spice-tour",
  "/zanzibar/activities/sunset-dhow-cruise", "/zanzibar/honeymoon",
  "/zanzibar/matemwe-and-kigomani", "/zanzibar/nungwi-and-kendwa", "/zanzibar/packages",
  "/zanzibar/paje-and-jambiani", "/zanzibar/safari-and-beach", "/zanzibar/stone-town",
  "/zanzibar/where-to-stay", "/day-trips", "/day-trips/arusha-national-park",
  "/day-trips/chemka-hot-springs", "/day-trips/lake-duluti-canoeing", "/day-trips/lake-manyara",
  "/day-trips/maasai-boma-cultural-tour", "/day-trips/materuni-waterfalls-and-coffee",
  "/day-trips/mto-wa-mbu-village-tour", "/day-trips/ngorongoro-crater", "/day-trips/tarangire",
  "/experiences", "/experiences/cultural-experiences", "/experiences/luxury-safaris",
  "/travel-guide", "/travel-guide/best-time-to-visit", "/travel-guide/climate-and-seasons",
  "/travel-guide/getting-to-tanzania", "/travel-guide/health-and-vaccinations",
  "/travel-guide/packing-list", "/travel-guide/safety-for-women-travelers",
  "/travel-guide/tipping-guide", "/travel-guide/visas-and-entry",
  "/travel-guide/what-to-expect-on-safari", "/blog", "/faq", "/contact", "/book",
  "/booking-terms", "/plan-your-safari", "/privacy-policy", "/terms", "/group-departures",
  ...safaris.map(({ slug }) => `/safaris/packages/${slug}`),
  ...ngorongoroPackages.map(({ slug }) => `/safaris/packages/${slug}`),
  ...tarangirePackages.map(({ slug }) => `/safaris/packages/${slug}`),
  ...lakeManyaraPackages.map(({ slug }) => `/safaris/packages/${slug}`),
  ...DAY_TRIP_PACKAGES.map(({ slug }) => `/safaris/packages/${slug}`),
  ...DAY_TRIPS.map(({ route }) => route),
  ...serengetiPackages.map(({ slug }) => `/safaris/serengeti/packages/${slug}`),
  ...EXPERIENCES.filter(({ published }) => published).map(({ route }) => route),
];

const sections: [string, string][] = [
  ["/safaris", "Safaris"], ["/kilimanjaro", "Kilimanjaro"], ["/zanzibar", "Zanzibar"],
  ["/day-trips", "Day Trips"], ["/experiences", "Experiences"], ["/travel-guide", "Travel Guide"],
  ["/blog", "Blog"],
];

const titleOverrides: Record<string, string> = {
  "/": "Home",
  "/safaris": "Safaris",
  "/tanzania-safari": "Tanzania Safari",
  "/safaris/packages": "Safari Packages",
  "/safaris/ngorongoro": "Ngorongoro Conservation Area",
  "/safaris/ngorongoro/crater": "Ngorongoro Crater",
  "/safaris/ngorongoro/highlands-empakaai": "Highlands and Empakaai",
  "/safaris/ngorongoro/maasai-cultural-visit": "Maasai Cultural Visit",
  "/safaris/ngorongoro/olduvai-gorge": "Olduvai Gorge",
  "/safaris/ngorongoro/where-to-stay": "Where to Stay in Ngorongoro",
  "/safaris/tarangire": "Tarangire Safari: Elephants, Baobabs and Big Skies",
  "/safaris/tarangire/elephants-and-baobabs": "Tarangire Elephants and Baobabs: Where and When to See",
  "/safaris/tarangire/where-to-stay": "Where to Stay in Tarangire: Lodges and Tented Camps",
  "/safaris/serengeti": "Serengeti National Park",
  "/safaris/serengeti/central-seronera": "Central Serengeti (Seronera)",
  "/safaris/serengeti/great-migration": "The Great Migration",
  "/safaris/serengeti/hot-air-balloon": "Hot-Air Balloon Safari",
  "/safaris/serengeti/northern-serengeti": "Northern Serengeti",
  "/safaris/serengeti/southern-ndutu": "Southern Serengeti and Ndutu",
  "/safaris/serengeti/where-to-stay": "Where to Stay",
  "/safaris/serengeti/western-corridor": "Western Corridor",
  "/safaris/serengeti/packages": "Serengeti Safari Packages",
  "/kilimanjaro/packages": "Climb Packages",
  "/kilimanjaro/routes": "Kilimanjaro Routes",
  "/kilimanjaro/group-departures": "Kilimanjaro Group Departures",
  "/kilimanjaro/private-climbs": "Private Kilimanjaro Climbs",
  "/kilimanjaro/climb-and-safari": "Kilimanjaro Climb and Safari",
  "/kilimanjaro/climb-and-zanzibar": "Kilimanjaro Climb and Zanzibar",
  "/team": "Meet the Roarers",
  "/faq": "FAQ",
  "/day-trips": "Day Trips from Arusha",
  "/day-trips/ngorongoro-crater": "Ngorongoro Crater Day Trip",
  "/day-trips/lake-manyara": "Lake Manyara Day Trip",
  "/day-trips/arusha-national-park": "Arusha National Park Day Trip",
};

function humanize(path: string) {
  if (titleOverrides[path]) return titleOverrides[path];
  const experienceTitle = EXPERIENCES.find(({ route }) => route === path)?.title;
  if (experienceTitle) return experienceTitle;
  const packageTitle = safaris.find(({ slug }) => path === `/safaris/packages/${slug}`)?.title;
  if (packageTitle) return packageTitle;
  const ngorongoroPackageTitle = ngorongoroPackages.find(({ slug }) => path === `/safaris/packages/${slug}`)?.title;
  if (ngorongoroPackageTitle) return ngorongoroPackageTitle;
  const tarangirePackageTitle = tarangirePackages.find(({ slug }) => path === `/safaris/packages/${slug}`)?.name;
  if (tarangirePackageTitle) return tarangirePackageTitle;
  const lakeManyaraPackageTitle = lakeManyaraPackages.find(({ slug }) => path === `/safaris/packages/${slug}`)?.name;
  if (lakeManyaraPackageTitle) return lakeManyaraPackageTitle;
  const dayTripPackageTitle = DAY_TRIP_PACKAGES.find(({ slug }) => path === `/safaris/packages/${slug}`)?.name;
  if (dayTripPackageTitle) return dayTripPackageTitle;
  const dayTripTitle = DAY_TRIPS.find((trip) => trip.route === path)?.title;
  if (dayTripTitle) return dayTripTitle;
  const serengetiPackageTitle = serengetiPackages.find(({ slug }) => path === `/safaris/serengeti/packages/${slug}`)?.title;
  if (serengetiPackageTitle) return serengetiPackageTitle;
  if (path === "/") return "Home";
  return path.split("/").filter(Boolean).at(-1)!.split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

function sectionFor(path: string) {
  return sections.find(([prefix]) => path === prefix || path.startsWith(`${prefix}/`))?.[1] ?? "Company";
}

export const routeRegistry: RouteDefinition[] = [...new Set(staticPaths)].map((path) => ({
  path,
  title: humanize(path),
  section: sectionFor(path),
}));

export const routeTitleMap: Record<string, string> = Object.fromEntries(
  routeRegistry.map(({ path, title }) => [path, title]),
);

export function createBreadcrumbs(path: string, titleMap: Record<string, string> = routeTitleMap) {
  const segments = path.split("/").filter(Boolean);
  const crumbs = [{ title: "Home", href: "/" }];
  let currentPath = "";

  for (const segment of segments) {
    currentPath += `/${segment}`;
    const title = titleMap[currentPath] ?? segment
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    crumbs.push({ title, href: currentPath });
  }

  return crumbs;
}
