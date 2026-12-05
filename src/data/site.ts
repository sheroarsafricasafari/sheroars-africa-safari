export const siteConfig = {
  name: "SheRoarsAfricaSafari",
  shortName: "She Roars Africa Safari",
  tagline: "Wild Tanzania, Led by Women Who Roar",
  url: "https://sheroarsafricasafari.com", // TODO(REPLACE): replace with the production domain.
  email: "sheroarsafricasafari@gmail.com",
  phoneDisplay: "+255 748 157 630",
  phoneLocal: "0748 157 630",
  phoneTel: "+255748157630",
  whatsappNumber: "255748157630",
  whatsappUrl: "https://wa.me/255748157630",
  whatsappUrlWithMessage(message: string) {
    return `${this.whatsappUrl}?text=${encodeURIComponent(message)}`;
  },
  defaultWhatsappMessage: "Hello She Roars Africa Safari! I'd like to plan a trip to Tanzania. Could you please share more details about our safaris, Kilimanjaro climbs and Zanzibar packages? Thank you.",
  address: "", // TODO(REPLACE): publish the verified business address.
  hours: "Monday to Saturday, 8:00 to 18:00 East Africa Time", // TODO(CONFIRM): verify business hours.
  responseTime: "within 24 hours", // TODO(CONFIRM): verify the response-time commitment.
  reviews: {
    google: "", // TODO(REPLACE): add the real Google review profile URL.
    tripadvisor: "", // TODO(REPLACE): add the real TripAdvisor review profile URL.
  },
  mapUrl: "", // TODO(REPLACE): set the Google Maps link for the office.
  credentials: [] as { label: string; href?: string }[], // TODO(REPLACE): add verified credentials before displaying any badges.
  socials: {
    instagram: "https://instagram.com/replace-this", // TODO(REPLACE)
    facebook: "https://facebook.com/replace-this", // TODO(REPLACE)
    tiktok: "https://tiktok.com/@replace-this", // TODO(REPLACE)
    youtube: "https://youtube.com/@replace-this", // TODO(REPLACE)
  },
};

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & {
  children?: NavItem[];
  group?: string;
  description?: string;
};

export const navigation: NavItem[] = [
  { label: "Safaris", href: "/safaris", children: [
    { label: "Safari Homepage", href: "/safaris", group: "Start Planning", description: "Explore Tanzania's safari destinations and find your next journey." },
    { label: "Tanzania Safari", href: "/tanzania-safari", group: "Start Planning", description: "An overview of Tanzania's northern safari destinations and planning seasons." },
    { label: "Safari Packages", href: "/safaris/packages", group: "Start Planning", description: "Browse safari journeys across Tanzania." },
    { label: "Serengeti", href: "/safaris/serengeti", group: "Destinations", description: "Explore the regions, seasons and signature experiences of the Serengeti.", children: [
      { label: "Central Serengeti (Seronera)", href: "/safaris/serengeti/central-seronera", group: "Explore the Regions" },
      { label: "Northern Serengeti", href: "/safaris/serengeti/northern-serengeti", group: "Explore the Regions" },
      { label: "Western Corridor", href: "/safaris/serengeti/western-corridor", group: "Explore the Regions" },
      { label: "Southern Serengeti and Ndutu", href: "/safaris/serengeti/southern-ndutu", group: "Explore the Regions" },
      { label: "The Great Migration", href: "/safaris/serengeti/great-migration", group: "Plan Your Experience" },
      { label: "Where to Stay", href: "/safaris/serengeti/where-to-stay", group: "Plan Your Experience" },
      { label: "Hot-Air Balloon Safari", href: "/safaris/serengeti/hot-air-balloon", group: "Plan Your Experience" },
    ] },
    { label: "Ngorongoro", href: "/safaris/ngorongoro", group: "Destinations", description: "Explore the crater and Ngorongoro highlands.", children: [
      { label: "Ngorongoro Crater", href: "/safaris/ngorongoro/crater", group: "Explore the Area" },
      { label: "Highlands and Empakaai", href: "/safaris/ngorongoro/highlands-empakaai", group: "Explore the Area" },
      { label: "Maasai Cultural Visit", href: "/safaris/ngorongoro/maasai-cultural-visit", group: "Explore the Area" },
      { label: "Olduvai Gorge", href: "/safaris/ngorongoro/olduvai-gorge", group: "Explore the Area" },
      { label: "Where to Stay", href: "/safaris/ngorongoro/where-to-stay", group: "Plan Your Experience" },
    ] },
    { label: "Tarangire", href: "/safaris/tarangire", group: "Destinations", description: "Discover baobab country and elephant herds.", children: [
      { label: "Elephants and Baobabs", href: "/safaris/tarangire/elephants-and-baobabs", group: "Explore the Park" },
      { label: "Where to Stay", href: "/safaris/tarangire/where-to-stay", group: "Plan Your Experience" },
    ] },
    { label: "Lake Manyara", href: "/safaris/lake-manyara", group: "Destinations", description: "Explore a compact park of forest, escarpment and lake." },
  ] },
  { label: "Kilimanjaro", href: "/kilimanjaro", children: [
    { label: "Routes", href: "/kilimanjaro/routes", children: [
      { label: "Machame", href: "/kilimanjaro/routes/machame", group: "Routes" },
      { label: "Lemosho", href: "/kilimanjaro/routes/lemosho", group: "Routes" },
      { label: "Marangu", href: "/kilimanjaro/routes/marangu", group: "Routes" },
      { label: "Rongai", href: "/kilimanjaro/routes/rongai", group: "Routes" },
      { label: "Northern Circuit", href: "/kilimanjaro/routes/northern-circuit", group: "Routes" },
      { label: "Umbwe", href: "/kilimanjaro/routes/umbwe", group: "Routes" },
    ] },
    { label: "Climb Packages", href: "/kilimanjaro/packages" },
    { label: "Private Climbs", href: "/kilimanjaro/private-climbs" },
    { label: "Group Departures", href: "/kilimanjaro/group-departures" },
    { label: "Climb and Safari", href: "/kilimanjaro/climb-and-safari" },
    { label: "Climb and Zanzibar", href: "/kilimanjaro/climb-and-zanzibar" },
    { label: "Climbing Guide", href: "/kilimanjaro/guide", children: [
      { label: "Training and Fitness", href: "/kilimanjaro/guide/training-and-fitness", group: "Preparation" },
      { label: "Altitude Sickness", href: "/kilimanjaro/guide/altitude-sickness", group: "Preparation" },
      { label: "Packing List", href: "/kilimanjaro/guide/packing-list", group: "Gear" },
      { label: "Gear Rental", href: "/kilimanjaro/guide/gear-rental", group: "Gear" },
      { label: "Summit Night", href: "/kilimanjaro/guide/summit-night-uhuru-peak", group: "On the mountain" },
      { label: "Food and Camping", href: "/kilimanjaro/guide/food-and-camping", group: "On the mountain" },
      { label: "Permits, Fees and Visas", href: "/kilimanjaro/guide/permits-park-fees-and-visas", group: "Planning" },
      { label: "Women on Kilimanjaro", href: "/kilimanjaro/guide/women-on-kilimanjaro", group: "Planning" },
      { label: "Tipping Guide", href: "/kilimanjaro/guide/tipping-guide", group: "Planning" },
      { label: "Success Rates", href: "/kilimanjaro/guide/success-rates", group: "Planning" },
    ] },
    { label: "Kilimanjaro FAQ", href: "/kilimanjaro/faq" },
    { label: "Mount Meru", href: "/kilimanjaro/mount-meru" },
    { label: "Guides and Porters", href: "/kilimanjaro/guides-and-porters" },
    { label: "Kilimanjaro Safety", href: "/kilimanjaro/safety" },
    { label: "Climber Reviews", href: "/kilimanjaro/reviews" },
  ] },
  { label: "Zanzibar", href: "/zanzibar", children: [
    { label: "Zanzibar Overview", href: "/zanzibar" },
    { label: "Stone Town", href: "/zanzibar/stone-town" },
    { label: "Nungwi and Kendwa", href: "/zanzibar/nungwi-and-kendwa" },
    { label: "Paje and Jambiani", href: "/zanzibar/paje-and-jambiani" },
    { label: "Matemwe and Kigomani", href: "/zanzibar/matemwe-and-kigomani" },
    { label: "Zanzibar Packages", href: "/zanzibar/packages" },
    { label: "Climb and Zanzibar", href: "/kilimanjaro/climb-and-zanzibar" },
    { label: "Where to Stay", href: "/zanzibar/where-to-stay" },
    { label: "Activities", href: "/zanzibar/activities", children: [
      { label: "Activity Guide", href: "/zanzibar/activities", group: "Explore" },
      { label: "Spice Farm Tour", href: "/zanzibar/activities/spice-tour", group: "Explore" },
      { label: "Prison Island", href: "/zanzibar/activities/prison-island", group: "Explore" },
      { label: "Jozani Forest", href: "/zanzibar/activities/jozani-forest", group: "Explore" },
      { label: "Mnemba Snorkelling", href: "/zanzibar/activities/snorkeling-mnemba-atoll", group: "Explore" },
      { label: "Sunset Dhow Cruise", href: "/zanzibar/activities/sunset-dhow-cruise", group: "Explore" },
      { label: "Safari Blue", href: "/zanzibar/activities/safari-blue", group: "Explore" },
    ] },
    { label: "Safari and Beach", href: "/zanzibar/safari-and-beach" },
    { label: "Honeymoon", href: "/zanzibar/honeymoon" },
  ] },
  { label: "Day Trips", href: "/day-trips", children: [
    { label: "All Day Trips", href: "/day-trips" },
    { label: "Ngorongoro Crater", href: "/day-trips/ngorongoro-crater" },
    { label: "Lake Manyara", href: "/day-trips/lake-manyara" },
    { label: "Tarangire", href: "/safaris/packages/tarangire-day-safari" },
    { label: "Arusha National Park", href: "/day-trips/arusha-national-park" },
  ] },
  { label: "Experiences", href: "/experiences", children: [
    { label: "Honeymoon and Romance", href: "/experiences/honeymoon-and-romance" },
    { label: "Family Safaris", href: "/experiences/family-safaris" },
    { label: "Photography Safaris", href: "/experiences/photography-safaris" },
  ] },
  { label: "About", href: "/about", children: [
    { label: "Our Story", href: "/about" },
    { label: "Meet the Roarers", href: "/team" },
    { label: "Why She Roars", href: "/why-she-roars" },
    { label: "Giving Back", href: "/giving-back" },
  ] },
  { label: "Travel Guide", href: "/travel-guide" },
];

export const footerLinks = {
  safaris: [
    { label: "Serengeti", href: "/safaris/serengeti" },
    { label: "Ngorongoro", href: "/safaris/ngorongoro" },
    { label: "Tarangire", href: "/safaris/tarangire" },
    { label: "Lake Manyara", href: "/safaris/lake-manyara" },
    { label: "Safari Packages", href: "/safaris/packages" },
    { label: "Great Migration", href: "/safaris/serengeti/great-migration" },
  ],
  kilimanjaro: [
    { label: "Kilimanjaro Routes", href: "/kilimanjaro/routes" },
    { label: "Climb Packages", href: "/kilimanjaro/packages" },
    { label: "Private Climbs", href: "/kilimanjaro/private-climbs" },
    { label: "Group Departures", href: "/kilimanjaro/group-departures" },
    { label: "Kilimanjaro Guide", href: "/kilimanjaro/guide" },
    { label: "Kilimanjaro FAQ", href: "/kilimanjaro/faq" },
    { label: "Mount Meru", href: "/kilimanjaro/mount-meru" },
    { label: "Guides and Porters", href: "/kilimanjaro/guides-and-porters" },
    { label: "Kilimanjaro Safety", href: "/kilimanjaro/safety" },
    { label: "Climber Reviews", href: "/kilimanjaro/reviews" },
  ],
  explore: [
    { label: "Climb and Safari", href: "/kilimanjaro/climb-and-safari" },
    { label: "Climb and Zanzibar", href: "/kilimanjaro/climb-and-zanzibar" },
    { label: "Zanzibar", href: "/zanzibar" },
    { label: "Stone Town", href: "/zanzibar/stone-town" },
    { label: "Nungwi and Kendwa", href: "/zanzibar/nungwi-and-kendwa" },
    { label: "Paje and Jambiani", href: "/zanzibar/paje-and-jambiani" },
    { label: "Day Trips", href: "/day-trips" },
    { label: "Experiences", href: "/experiences" },
    { label: "Travel Guide", href: "/travel-guide" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Meet the Roarers", href: "/team" },
    { label: "Giving Back", href: "/giving-back" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
    { label: "Plan Your Safari", href: "/plan-your-safari" },
  ],
};
