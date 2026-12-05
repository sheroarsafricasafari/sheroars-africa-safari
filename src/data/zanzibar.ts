export type Season = "high" | "low";
export type Tier = "midRange" | "luxury";
export type Travellers = 1 | 2 | 4;

export const ZANZIBAR_LAST_REVIEWED = "December 2026";

export const ZANZIBAR_PRICE_NOTE =
  "Prices are per person sharing, in US dollars, and are our current estimates. They include accommodation, private vehicle transfers on the island and the activities listed. They do not include flights or ferry to Zanzibar, visas, mandatory visitor insurance, travel insurance, meals not listed, drinks or tips. We confirm every price in your personal quote.";

// TODO(CONFIRM): amount, validity, portal names, exemptions and whether one policy covers mainland plus Zanzibar. Recheck before launch.
export const VISITOR_INSURANCE_COPY =
  "Visitors to Tanzania are now required to hold mandatory visitor health insurance, typically around US$44 for stays of up to 92 days. It is bought online through the official insurer portal and is separate from your own travel insurance. If you are combining the mainland and Zanzibar, ask us and we will check what applies to your passport and dates before you travel.";

export const ZANZIBAR_SEASON_RULES = {
  high: "High season is June to October and December to February. These months are generally drier, with warm seas and popular beach conditions. December to February is hottest, and the island is usually busier.",
  low: "Low season is March to May, the long rains, and November, the short rains. The island is greener and quieter, and rates may be lower. Many days still have sunshine between showers, although some small hotels close during the heaviest weeks.",
} as const;

type PackagePrices = Record<Tier, Record<Season, Record<Travellers, number>>>;

// MODELLED ESTIMATES (nightly hotel rates + private vehicle + activities + 15 percent margin). TODO(REPLACE) with supplier-confirmed rates before launch.
export const ZANZIBAR_PACKAGES: {
  slug: string;
  title: string;
  nights: number;
  days: number;
  summary: string;
  bestFor: string;
  coastFocus: string;
  includedActivities: string[];
  styles?: string[];
  coastTags?: string[];
  itinerary: { day: number; title: string; description: string; overnight: string }[];
  prices: PackagePrices;
}[] = [
  {
    slug: "zanzibar-north-coast-escape",
    title: "North Coast Escape",
    days: 7,
    nights: 6,
    summary: "Stone Town, spice, tortoises, clear water and a sunset dhow, followed by unhurried days on the north-west coast.",
    bestFor: "First visits that combine history, spice and easy swimming.",
    coastFocus: "Stone Town, Nungwi and Kendwa",
    styles: ["Cultural", "Relaxed", "Active"],
    coastTags: ["north", "both"],
    includedActivities: ["Stone Town walking tour", "Spice farm visit", "Prison Island", "Mnemba Atoll snorkel by boat", "Sunset dhow cruise"],
    itinerary: [
      { day: 1, title: "Arrive in Stone Town", description: "Meet your driver and settle into a restored town house or small hotel. In the evening, walk the waterfront and browse the food stalls at Forodhani Gardens.", overnight: "Stone Town" },
      { day: 2, title: "Walk the old town", description: "A local guide introduces the carved doors, Darajani Market, the former slave market site, the Old Fort and the lanes between them. The afternoon is free, with an optional cooking class and rooftop dinner.", overnight: "Stone Town" },
      { day: 3, title: "Spice farm and Prison Island", description: "Smell and taste spices on a guided farm visit, then take a boat to Changuu Island to see its Aldabra tortoises. Transfer north to Nungwi after the excursions.", overnight: "Nungwi" },
      { day: 4, title: "A free beach day", description: "Keep the day open for swimming, reading or a walk near the village and its dhow builders. The north-west coast generally remains swimmable at different tide levels.", overnight: "Nungwi" },
      { day: 5, title: "Snorkel near Mnemba", description: "Take a boat trip to snorkel in the reef area around Mnemba, subject to sea conditions. Return for lunch and enjoy an unplanned afternoon.", overnight: "Nungwi" },
      { day: 6, title: "Kendwa and sunset sailing", description: "Relax on the coast or make a short transfer to Kendwa. In the evening, take a traditional dhow sailing trip at sunset, with what is served confirmed for your dates.", overnight: "Kendwa or Nungwi" },
      { day: 7, title: "Onward journey", description: "Your driver takes you to the airport or ferry port with time allowed for check-in and current traffic conditions.", overnight: "Departure" },
    ],
    prices: {
      midRange: { high: { 1: 1870, 2: 1190, 4: 1140 }, low: { 1: 1500, 2: 970, 4: 920 } },
      luxury: { high: { 1: 4910, 2: 3000, 4: 2930 }, low: { 1: 3740, 2: 2310, 4: 2240 } },
    },
  },
  {
    slug: "zanzibar-east-coast-slow-days",
    title: "East Coast Slow Days",
    days: 7,
    nights: 6,
    summary: "A short Stone Town stay followed by tidal flats, Jozani forest, a village visit and time to follow the wind.",
    bestFor: "Travellers drawn to nature, walking, village life and kitesurfing.",
    coastFocus: "Stone Town, Paje and Jambiani",
    styles: ["Cultural", "Active", "Relaxed"],
    coastTags: ["east"],
    includedActivities: ["Stone Town walking tour", "Jozani Forest", "A snorkel or dhow day", "Village and seaweed farm visit"],
    itinerary: [
      { day: 1, title: "Arrive in Stone Town", description: "Transfer to your accommodation and take an easy first walk along the waterfront. The evening food market is a relaxed introduction to local snacks and the seafront.", overnight: "Stone Town" },
      { day: 2, title: "Old town and the east coast", description: "Explore Stone Town with a local guide, then travel southeast to Paje. A spice farm stop may be added if timing and availability work for your dates.", overnight: "Paje" },
      { day: 3, title: "Jozani forest", description: "Walk with a ranger in Jozani Chwaka Bay National Park, known for the island's red colobus monkeys, and visit its mangrove boardwalk. Spend the afternoon by the beach.", overnight: "Paje" },
      { day: 4, title: "Village and seaweed visit", description: "Meet local seaweed farmers with a guide, learn how seaweed is grown and dried, and ask before taking photographs. The rest of the day is free.", overnight: "Paje or Jambiani" },
      { day: 5, title: "A day on the water", description: "Choose a suitable snorkel or dhow excursion based on the tide, weather and operator availability. Dolphin trips are only considered with clear distance and no-chasing practices.", overnight: "Paje or Jambiani" },
      { day: 6, title: "Choose your own pace", description: "Take a beginner kitesurf or windsurf lesson, join a yoga class or walk the flats at sunrise. Finish with a relaxed farewell dinner.", overnight: "Paje or Jambiani" },
      { day: 7, title: "Departure", description: "Transfer to the airport or ferry port with the route and timing reconfirmed for your travel day.", overnight: "Departure" },
    ],
    prices: {
      midRange: { high: { 1: 1830, 2: 1150, 4: 1100 }, low: { 1: 1440, 2: 920, 4: 870 } },
      luxury: { high: { 1: 5150, 2: 3120, 4: 3050 }, low: { 1: 3860, 2: 2360, 4: 2290 } },
    },
  },
  {
    slug: "zanzibar-grand-tour",
    title: "Zanzibar Grand Tour",
    days: 10,
    nights: 9,
    summary: "A slower island crossing with Stone Town, north-west sunsets, east-coast tides, forest and village life.",
    bestFor: "Honeymoons, anniversaries and travellers who want to experience both coasts.",
    coastFocus: "Stone Town, Nungwi or Kendwa, Paje or Jambiani",
    styles: ["Relaxed", "Cultural", "Active", "Romantic"],
    coastTags: ["both"],
    includedActivities: ["Stone Town walking tour", "Spice farm visit", "Prison Island", "Mnemba snorkel", "Sunset dhow cruise", "Jozani Forest", "East-coast snorkel or dhow day", "Village and seaweed visit"],
    itinerary: [
      { day: 1, title: "Arrive in Stone Town", description: "Meet your driver and settle into your Stone Town stay. Walk the waterfront in the evening and visit the food market if it is operating on your travel date.", overnight: "Stone Town" },
      { day: 2, title: "Old town stories", description: "Take a guided walk through the lanes, markets and historic sites. Keep the afternoon free or add a cooking class before dinner.", overnight: "Stone Town" },
      { day: 3, title: "Spice and sea", description: "Visit a spice farm and take a boat to Prison Island, with timings confirmed for your day. Continue north to the beach after the excursions.", overnight: "Nungwi or Kendwa" },
      { day: 4, title: "North-coast beach time", description: "Enjoy an unscheduled day for the beach, swimming and a village walk. Ask locally about conditions before swimming or boating.", overnight: "Nungwi or Kendwa" },
      { day: 5, title: "Mnemba snorkel trip", description: "Set out by boat for a snorkelling excursion in the Mnemba reef area, weather permitting. Your operator confirms the route and departure time.", overnight: "Nungwi or Kendwa" },
      { day: 6, title: "Sunset dhow", description: "Spend the day at your own pace, then sail at golden hour if conditions permit. Drinks and snacks depend on the confirmed operator.", overnight: "Nungwi or Kendwa" },
      { day: 7, title: "Visit Jozani and cross to the east", description: "Take a guided walk in Jozani Forest and along the mangrove boardwalk, then continue across the island to the east coast. Park access, timing and the stop are confirmed for your travel dates. The night plan is two Stone Town nights, four north-coast nights and three east-coast nights.", overnight: "Paje or Jambiani" },
      { day: 8, title: "Village and seaweed visit", description: "Walk with a local guide to learn about seaweed farming and village life. Keep the afternoon free and check the tide before heading onto the flats.", overnight: "Paje or Jambiani" },
      { day: 9, title: "A final island day", description: "Choose a snorkel or dhow trip, a kitesurf lesson, or an easy beach day, depending on weather and tide. Your team can help arrange an option that suits your group.", overnight: "Paje or Jambiani" },
      { day: 10, title: "Departure", description: "Transfer to the airport or ferry port, allowing time for check-in and the route confirmed for your departure.", overnight: "Departure" },
    ],
    prices: {
      midRange: { high: { 1: 2840, 2: 1810, 4: 1740 }, low: { 1: 2260, 2: 1470, 4: 1400 } },
      luxury: { high: { 1: 7700, 2: 4710, 4: 4610 }, low: { 1: 5820, 2: 3610, 4: 3500 } },
    },
  },
  {
    slug: "zanzibar-beach-break",
    title: "Zanzibar Beach Break",
    days: 5,
    nights: 4,
    summary: "A short, easy beach stay with a Mnemba reef trip, free time and a sunset dhow cruise.",
    bestFor: "First-timers who already know Stone Town, or a short rest after a safari or climb.",
    coastFocus: "North or north-east coast, selected around your swimming and evening preferences",
    includedActivities: ["Mnemba Atoll snorkel with a guide", "Sunset dhow cruise"],
    styles: ["Relaxed", "Active"],
    coastTags: ["north", "north-east", "beach"],
    itinerary: [
      { day: 1, title: "Arrive and settle by the beach", description: "Meet your driver at Zanzibar airport and transfer to a north or north-east coast stay chosen with you. Settle in at an easy pace and enjoy your first sunset on the sand, checking local tide and swimming advice before entering the water.", overnight: "North or north-east coast" },
      { day: 2, title: "Snorkel near Mnemba", description: "Join a guided boat trip to reef sites around Mnemba, subject to sea conditions and the operator's route. Keep the afternoon free to rest, swim where conditions allow or enjoy the hotel.", overnight: "North or north-east coast" },
      { day: 3, title: "A day without a timetable", description: "Use the open day to read, swim at a suitable tide, walk the village or relax by the pool. A spa visit or paddleboard can be requested separately, so you can choose without turning the package into a fixed schedule.", overnight: "North or north-east coast" },
      { day: 4, title: "Sail into the evening", description: "Keep the morning slow, then take the included sunset dhow cruise if weather and operator arrangements permit. Return for a relaxed evening and confirm drinks, snacks and boarding details in your trip plan.", overnight: "North or north-east coast" },
      { day: 5, title: "Transfer to the airport", description: "Enjoy breakfast and a final beach walk if your departure time allows. Your private transfer leaves generous time for Zanzibar airport, with the pickup schedule confirmed for your travel day.", overnight: "Departure" },
    ],
    prices: {
      midRange: { high: { 1: 1270, 2: 800, 4: 760 }, low: { 1: 1000, 2: 640, 4: 600 } },
      luxury: { high: { 1: 3690, 2: 2240, 4: 2190 }, low: { 1: 2750, 2: 1690, 4: 1630 } },
    },
  },
  {
    slug: "zanzibar-honeymoon-escape",
    title: "Zanzibar Honeymoon Escape",
    days: 8,
    nights: 7,
    summary: "Two Stone Town nights followed by five nights on the north or north-east coast, with guided experiences and room to slow down.",
    bestFor: "Two travellers who want a thoughtful mix of town, reef and beach time.",
    coastFocus: "Stone Town and the north or north-east coast",
    includedActivities: ["Stone Town walking tour", "Swahili cooking class for two", "Mnemba Atoll snorkel", "Sunset dhow cruise"],
    styles: ["Romantic", "Cultural", "Relaxed", "Active"],
    coastTags: ["north", "north-east", "both"],
    itinerary: [
      { day: 1, title: "Arrive in Stone Town", description: "Meet your driver at Zanzibar airport and transfer to your Stone Town stay. Unpack, take a gentle waterfront walk if you feel rested and make your own dinner plan; the package includes breakfast, not dinner.", overnight: "Stone Town" },
      { day: 2, title: "Old town and a shared cooking class", description: "A local guide introduces the lanes, carved doors and trading history during a Stone Town walk. Later, join a cooking class for two, then visit Forodhani Gardens if it is open and convenient; evening food is at your own choice unless confirmed otherwise.", overnight: "Stone Town" },
      { day: 3, title: "Cross the island to the coast", description: "Travel to a north or north-east stay selected around your preferred beach, swimming and evening pace. Arrive with time to settle in and watch the light change over the sea.", overnight: "North or north-east coast" },
      { day: 4, title: "A guided Mnemba reef trip", description: "Set out by boat for a guided snorkel around reef sites near Mnemba, subject to weather and sea conditions. The afternoon is intentionally open for a swim at a suitable tide, a nap or time together at the property.", overnight: "North or north-east coast" },
      { day: 5, title: "Rest and choose your own afternoon", description: "A free day leaves space to recover from transfers and enjoy the coast without rushing. A spa visit, private dinner or paddleboard can be requested as an extra, but none is included in this package price.", overnight: "North or north-east coast" },
      { day: 6, title: "A sunset dhow cruise for two", description: "Spend the morning at your own pace and take the included dhow cruise in the late afternoon if conditions allow. The operator confirms the boat, boarding point, refreshments and return time before departure.", overnight: "North or north-east coast" },
      { day: 7, title: "Keep a final day open", description: "Choose a quiet beach day or ask us to arrange a suitable boat or village experience. Keeping this day flexible gives you room to respond to weather, tide and how much activity you want.", overnight: "North or north-east coast" },
      { day: 8, title: "Transfer to your onward connection", description: "Enjoy breakfast and check out at the time agreed with your property. A private vehicle takes you to the airport or ferry port with a generous buffer confirmed for your departure.", overnight: "Departure" },
    ],
    prices: {
      midRange: { high: { 1: 2120, 2: 1330, 4: 1270 }, low: { 1: 1680, 2: 1070, 4: 1010 } },
      luxury: { high: { 1: 5750, 2: 3480, 4: 3390 }, low: { 1: 4340, 2: 2650, 4: 2570 } },
    },
  },
];

export type CombinedTripStep = { day: number; title: string; text: string };

export type CombinedTripPlan = {
  slug: string;
  title: string;
  days: number;
  safariNights: number;
  beachNights: number;
  stoneTownNights?: number;
  summary: string;
  bestFor: string;
  pace: "Brisk" | "Balanced" | "Unhurried";
  paceNote: string;
  steps: CombinedTripStep[];
};

// TODO(REPLACE): replace the general fare wording with a supplier-confirmed estimate before publication.
// TODO(CONFIRM): check routing, flight schedules, park access and realistic driving times for each sample before quoting.
export const DOMESTIC_FLIGHT_NOTE =
  "A one-way light-aircraft or scheduled flight from the northern safari circuit or Arusha to Zanzibar typically costs a few hundred US dollars per person; we price it in your quote.";

export const SAFARI_BEACH_PLANS: CombinedTripPlan[] = [
  {
    slug: "seven-day-quick-combination",
    title: "7 days: a quick safari and beach combination",
    days: 7,
    safariNights: 3,
    beachNights: 3,
    stoneTownNights: 2,
    summary: "A compact northern-circuit visit with one wildlife area, a crater stop and a short Zanzibar stay.",
    bestFor: "Travellers with limited leave who are comfortable with a brisk pace.",
    pace: "Brisk",
    paceNote: "This is a fast outline. Check the arrival time, park route and flight connection before booking.",
    steps: [
      { day: 1, title: "Arrive and rest in Arusha", text: "Meet your driver and settle in after the international flight. Keep the evening light and confirm the next day's pickup." },
      { day: 2, title: "Tarangire or Lake Manyara", text: "Choose a park that fits your route and available time for a guided game drive. The exact park and overnight stop depend on the confirmed safari plan." },
      { day: 3, title: "Ngorongoro area", text: "Continue toward the crater area and plan a game drive if timing and park access allow. Your guide confirms the route, permits and overnight location." },
      { day: 4, title: "Fly to Zanzibar and settle in Stone Town", text: "Travel to the airport with a connection buffer, then transfer to Stone Town if the flight schedule works. Take an easy waterfront walk and keep dinner flexible." },
      { day: 5, title: "Stone Town and a guided island visit", text: "Choose a guided town walk or a spice visit, with a boat excursion only if the schedule and sea conditions suit. Confirm the order with your local guide." },
      { day: 6, title: "Move to the north coast", text: "Transfer to a north or north-west beach stay selected around swimming and evening preferences. Leave the rest of the day open to settle in." },
      { day: 7, title: "Depart Zanzibar", text: "Transfer to the airport or ferry port with time for the confirmed check-in requirements. Keep onward flight details available to your driver." },
    ],
  },
  {
    slug: "ten-day-balanced-combination",
    title: "10 days: a balanced safari and Zanzibar stay",
    days: 10,
    safariNights: 5,
    beachNights: 4,
    stoneTownNights: 2,
    summary: "A northern safari circuit followed by time for Stone Town and two nights on the coast.",
    bestFor: "First-time visitors who want wildlife, culture and a short beach pause.",
    pace: "Balanced",
    paceNote: "The route still includes several transfers. Flight availability and the order of parks determine the final schedule.",
    steps: [
      { day: 1, title: "Arrive in Arusha", text: "Rest after your international journey and meet your safari team. Use the evening to check luggage limits and the next day's departure time." },
      { day: 2, title: "Tarangire National Park", text: "Set out for a guided game drive and stay in the area confirmed for your itinerary. Wildlife sightings depend on season and conditions." },
      { day: 3, title: "Travel toward the Serengeti", text: "Continue through the northern circuit with a game drive en route where timing permits. Your guide confirms park gates, travel time and overnight arrangements." },
      { day: 4, title: "Serengeti game drive", text: "Spend a full day exploring with your guide and allow time for the drive between areas. Wildlife movement changes through the year and cannot be guaranteed." },
      { day: 5, title: "Ngorongoro area", text: "Travel toward the crater area and confirm whether a crater visit fits the park schedule. Overnight location and permit timing are set in the final itinerary." },
      { day: 6, title: "Fly to Zanzibar", text: "Connect by air when a suitable route is available, allowing a buffer for the drive to the departure airstrip. Settle into Stone Town after arrival." },
      { day: 7, title: "Explore Stone Town", text: "Take a guided walk through the historic centre and choose a relaxed meal at your own pace. Ask before photographing residents, especially in residential lanes." },
      { day: 8, title: "Transfer to the north coast", text: "Move to a beach stay chosen for your swimming and evening preferences. Keep the afternoon open rather than adding a tightly timed excursion." },
      { day: 9, title: "A free beach day", text: "Swim where and when local conditions are suitable or arrange an optional activity separately. The exact beach access depends on your selected property." },
      { day: 10, title: "Depart Zanzibar", text: "Use a confirmed transfer to reach your airport or ferry connection. Leave enough time for check-in and current road conditions." },
    ],
  },
  {
    slug: "twelve-day-slower-combination",
    title: "12 days: a slower safari and beach combination",
    days: 12,
    safariNights: 6,
    beachNights: 5,
    stoneTownNights: 2,
    summary: "Add another Serengeti night and a longer Zanzibar stay for a less compressed trip.",
    bestFor: "Travellers who want an extra game-drive day and more time on the island.",
    pace: "Balanced",
    paceNote: "The extra nights create more breathing room, but park access and flight timings still shape the route.",
    steps: [
      { day: 1, title: "Arrive and rest in Arusha", text: "Settle in after your international flight and review the plan with your guide. Confirm what luggage can be carried on any light-aircraft sector." },
      { day: 2, title: "Tarangire National Park", text: "Take a guided game drive and overnight in the location confirmed for your route. Park access and wildlife sightings vary by season." },
      { day: 3, title: "Continue toward the Serengeti", text: "Travel through the northern circuit with a stop or game drive where timing allows. Confirm the exact route and overnight before departure." },
      { day: 4, title: "Serengeti game drive", text: "Explore the park with your guide and allow time for wildlife viewing and the drive between areas. The best area depends on season and current wildlife movement." },
      { day: 5, title: "A second Serengeti day", text: "Keep another day for game drives rather than adding a long transfer. Your guide adjusts the route to park rules and current conditions." },
      { day: 6, title: "A final Serengeti day", text: "Use the additional night to explore another suitable area or enjoy a slower schedule. Confirm the next day's transfer and any flight check-in requirements." },
      { day: 7, title: "Ngorongoro area", text: "Travel toward the crater area and include a crater visit only when permits and timing fit. Your written itinerary confirms where you stay." },
      { day: 8, title: "Fly to Zanzibar", text: "Travel to the departure airstrip with a generous buffer and connect to Zanzibar if the schedule suits. Settle into Stone Town for the evening." },
      { day: 9, title: "Stone Town at an easy pace", text: "Choose a guided walk, a local meal or free time to explore the historic centre. Plan any extra visit around opening times and transport." },
      { day: 10, title: "Transfer to the coast", text: "Move to a north or north-east coast stay selected for your beach priorities. Keep the afternoon open for rest." },
      { day: 11, title: "A full day by the sea", text: "Enjoy a free day or request an optional excursion, subject to tide, weather and availability. Follow local swimming guidance." },
      { day: 12, title: "Depart Zanzibar", text: "Transfer to the airport or ferry port with timing confirmed for your connection. Keep a buffer for traffic and check-in." },
    ],
  },
  {
    slug: "fourteen-day-slower-combination",
    title: "14 days: a slower safari and two-coast island stay",
    days: 14,
    safariNights: 7,
    beachNights: 6,
    stoneTownNights: 2,
    summary: "Allow more time in the Serengeti, then combine Stone Town with north and east coast stays.",
    bestFor: "Travellers who prefer a more relaxed pace and want to compare two island coasts.",
    pace: "Unhurried",
    paceNote: "This outline needs careful routing. Confirm the flight, park access, coast transfer and all overnight locations before booking.",
    steps: [
      { day: 1, title: "Arrive and rest in Arusha", text: "Settle in after your international journey and review the safari plan. Keep the evening free and confirm luggage limits for any small aircraft." },
      { day: 2, title: "Tarangire National Park", text: "Take a guided game drive and stay in the area confirmed for your route. Wildlife sightings and park access depend on current conditions." },
      { day: 3, title: "Travel toward the Serengeti", text: "Continue through the northern circuit with time for a game drive where the schedule permits. Your guide confirms the route and overnight stop." },
      { day: 4, title: "Serengeti game drive", text: "Explore the park with a guide and allow time for wildlife viewing. The best area changes with season and animal movement." },
      { day: 5, title: "Serengeti at a slower pace", text: "Spend another day in the park instead of changing camps. Keep the route flexible within park rules and the confirmed itinerary." },
      { day: 6, title: "A further Serengeti day", text: "Use the extra night for another game-drive area or a slower day. Sightings are never guaranteed, so enjoy the landscape as well as wildlife." },
      { day: 7, title: "Ngorongoro area", text: "Travel toward the crater and include a visit if access and timing work. Confirm permits, drive time and overnight location with your guide." },
      { day: 8, title: "Fly to Zanzibar", text: "Connect to Zanzibar with a buffer for the drive to the departure airstrip. Settle into Stone Town after arrival if the flight schedule allows." },
      { day: 9, title: "Stone Town and local food", text: "Take a guided walk or explore independently at an easy pace. Ask permission before photographing people and choose modest clothing in town." },
      { day: 10, title: "Move to the north coast", text: "Transfer to a north coast stay for swimming and sunset options. Keep the afternoon free after the cross-island drive." },
      { day: 11, title: "North coast at your own pace", text: "Choose a beach day or a suitable boat trip after checking sea conditions. Confirm the excursion inclusions before booking." },
      { day: 12, title: "Cross to the east coast", text: "Move to Paje or Jambiani if tides, village life or wind sports suit your plans. Plan swimming around the tide and ask locally about the shoreline." },
      { day: 13, title: "Jozani or a seaweed visit", text: "Choose a guided forest visit or a respectful village experience, subject to opening times and availability. Keep time for the beach and confirm the departure transfer." },
      { day: 14, title: "Depart Zanzibar", text: "Transfer to the airport or ferry port with a schedule confirmed for your onward travel. Allow time for check-in and road conditions." },
    ],
  },
];

const honeymoonEscapePackage = ZANZIBAR_PACKAGES.find((item) => item.slug === "zanzibar-honeymoon-escape");
if (!honeymoonEscapePackage) {
  throw new Error("Missing required Zanzibar Honeymoon Escape package data.");
}

export const HONEYMOON_PLANS: CombinedTripPlan[] = [
  {
    slug: "eight-day-zanzibar-only",
    title: "8 days: Zanzibar only",
    days: 8,
    safariNights: 0,
    beachNights: honeymoonEscapePackage.nights,
    stoneTownNights: 2,
    summary: "Two Stone Town nights followed by five nights on the north or north-east coast.",
    bestFor: "Couples who want island time without adding a mainland safari.",
    pace: "Unhurried",
    paceNote: "The package itinerary gives you guided experiences and open time to rest.",
    steps: honeymoonEscapePackage.itinerary.map(({ day, title, description }) => ({ day, title, text: description })),
  },
  {
    slug: "ten-day-safari-and-island",
    title: "10 days: safari and island",
    days: 10,
    safariNights: 5,
    beachNights: 4,
    stoneTownNights: 2,
    summary: "A northern safari circuit followed by two Stone Town nights and two nights on the coast.",
    bestFor: "Couples who want a short but meaningful wildlife and island combination.",
    pace: "Balanced",
    paceNote: "Allow for safari transfers, the domestic flight and the cross-island drive.",
    steps: [
      { day: 1, title: "Arrive in Arusha", text: "Rest after your international journey and review the safari route. Keep the evening free for a gentle start." },
      { day: 2, title: "Tarangire National Park", text: "Take a guided game drive and stay in the area confirmed for your route. Wildlife sightings depend on season and conditions." },
      { day: 3, title: "Continue to the Serengeti", text: "Travel through the northern circuit with a game drive where timing permits. Your guide confirms park access and the overnight location." },
      { day: 4, title: "Serengeti game drive", text: "Explore the park with a guide and enjoy time for wildlife viewing. The best area depends on seasonal movement and current conditions." },
      { day: 5, title: "Ngorongoro area", text: "Travel toward the crater area and confirm whether a crater visit fits the park schedule. Overnight arrangements are confirmed in the written itinerary." },
      { day: 6, title: "Fly to Zanzibar", text: "Travel to the airstrip with time for check-in and connect to Zanzibar if a suitable flight is operating. Settle into Stone Town after arrival." },
      { day: 7, title: "Stone Town together", text: "Take a guided walk or leave the day open for a slow meal and time in the historic centre. Choose an evening plan that feels comfortable for you." },
      { day: 8, title: "Transfer to the north coast", text: "Move to a north or north-east stay chosen for beach access and privacy preferences. Keep the first afternoon free to settle in." },
      { day: 9, title: "A day to slow down", text: "Enjoy the coast or arrange an optional experience after checking weather and sea conditions. Any special meal or room request must be confirmed separately." },
      { day: 10, title: "Depart Zanzibar", text: "Transfer to your onward connection with a buffer confirmed for check-in and road conditions. Keep the day flexible around your flight time." },
    ],
  },
  {
    slug: "twelve-day-island-and-safari",
    title: "12 days: more safari and more coast",
    days: 12,
    safariNights: 6,
    beachNights: 5,
    stoneTownNights: 2,
    summary: "Add another Serengeti night and an extra coast day while keeping two nights for Stone Town.",
    bestFor: "Couples who want a little more time for wildlife and unhurried island days.",
    pace: "Unhurried",
    paceNote: "The extra nights reduce the rush, but flight and park schedules still need to align.",
    steps: [
      { day: 1, title: "Arrive and rest in Arusha", text: "Settle in after your international flight and review the route with your guide. Confirm baggage limits before any light-aircraft connection." },
      { day: 2, title: "Tarangire National Park", text: "Take a guided game drive and stay in the area confirmed for your route. Park access and wildlife sightings vary." },
      { day: 3, title: "Travel toward the Serengeti", text: "Continue through the northern circuit with a game drive where timing allows. Your guide confirms the route and overnight stop." },
      { day: 4, title: "Serengeti game drive", text: "Explore the park with your guide and keep time for the drive between areas. The best location changes through the seasons." },
      { day: 5, title: "A second Serengeti day", text: "Use another day for game drives without changing camps. Wildlife sightings are never guaranteed." },
      { day: 6, title: "A final Serengeti night", text: "Spend one more night in the park or a suitable nearby area. Confirm the next day's transfer, permits and flight buffer." },
      { day: 7, title: "Ngorongoro area", text: "Travel toward the crater and include a visit when access and timing allow. The overnight location is set in the final itinerary." },
      { day: 8, title: "Fly to Zanzibar", text: "Connect to Zanzibar if the flight schedule works with your safari route. Settle into Stone Town and keep the evening relaxed." },
      { day: 9, title: "Stone Town at an easy pace", text: "Choose a guided walk, local food or a quiet afternoon together. Ask before taking photographs of residents." },
      { day: 10, title: "Transfer to the coast", text: "Move to a north or north-east coast stay selected around your priorities. Allow time to settle in after the drive." },
      { day: 11, title: "A free day by the sea", text: "Enjoy the beach or request an optional trip after checking tide, weather and availability. Follow local advice before swimming." },
      { day: 12, title: "Depart Zanzibar", text: "Transfer to your onward connection with time allowed for current check-in needs. Confirm the pickup with your accommodation." },
    ],
  },
];

export const STAY_RATES_FROM = {
  stoneTown: { midRange: { high: 110, low: 85 }, luxury: { high: 250, low: 190 } },
  beach: { midRange: { high: 125, low: 90 }, luxury: { high: 420, low: 300 } },
  singleTravellerMultiplier: 1.7,
} as const;

// TODO(REPLACE): modelled estimates for guided experiences and private transport. Confirm fees and boat hire against supplier quotes.
export const ACTIVITY_FROM_PRICES = {
  stoneTownWalkingTour: 35,
  spiceFarm: 30,
  prisonIsland: 25,
  jozaniForest: 40,
  snorkelDay: 70,
  sunsetDhow: 45,
  cookingClass: 40,
  // TODO(REPLACE): confirm a Menai Bay full-day trip with lunch and any conservation fee against a supplier quote.
  safariBlue: 85,
} as const;

// TODO(CONFIRM): verify current Stone Town food estimates with local vendors before publication.
export const STONE_TOWN_FOOD_ESTIMATES = {
  streetSnack: { low: 1, high: 5 },
  casualMeal: { low: 5, high: 15 },
  seafoodDinner: { low: 12, high: 30 },
} as const;

export type ZanzibarActivity = {
  slug: string;
  title: string;
  short: string;
  longWhat: string;
  duration: string;
  from: number | null;
  pricedLabel: string;
  bestFor: string;
  bestTime: string;
  difficulty: "Easy" | "Moderate";
  kidsOk: boolean;
  href: string | null;
  coastTags: ("stone-town" | "north" | "north-east" | "east" | "south" | "anywhere")[];
};

// TODO(CONFIRM): verify current durations and ethical availability before publication.
export const ZANZIBAR_ACTIVITIES: ZanzibarActivity[] = [
  {
    slug: "stone-town-walking-tour",
    title: "Stone Town walking tour",
    short: "Read the carved doors, harbour lanes and layered history with a local guide.",
    longWhat: "A guided walk connects landmarks, markets and residential lanes while explaining the history and daily life of the old town.",
    duration: "3 to 4 hours",
    from: ACTIVITY_FROM_PRICES.stoneTownWalkingTour,
    pricedLabel: `From US$${ACTIVITY_FROM_PRICES.stoneTownWalkingTour} per person`,
    bestFor: "First visits, architecture and history",
    bestTime: "Morning or late afternoon",
    difficulty: "Easy",
    kidsOk: true,
    href: "/zanzibar/stone-town",
    coastTags: ["stone-town"],
  },
  {
    slug: "spice-tour",
    title: "Spice farm tour",
    short: "Walk through a working farm, identify spices and taste seasonal fruit.",
    longWhat: "A farm guide introduces spice plants, herbs and fruit, with time to smell and learn how ingredients are used in local cooking.",
    duration: "3 to 4 hours plus transfer",
    from: ACTIVITY_FROM_PRICES.spiceFarm,
    pricedLabel: `From US$${ACTIVITY_FROM_PRICES.spiceFarm} per person`,
    bestFor: "Curious cooks and families",
    bestTime: "Morning, especially June to October",
    difficulty: "Easy",
    kidsOk: true,
    href: "/zanzibar/activities/spice-tour",
    coastTags: ["stone-town", "anywhere"],
  },
  {
    slug: "prison-island",
    title: "Prison Island and tortoises",
    short: "Take a chartered boat to Changuu Island for its ruins, beach and tortoise sanctuary.",
    longWhat: "The visit combines a short sea crossing with a walk around the island's historic buildings, Aldabra tortoise sanctuary and small beach.",
    duration: "About 3 hours door to door",
    from: ACTIVITY_FROM_PRICES.prisonIsland,
    pricedLabel: `From US$${ACTIVITY_FROM_PRICES.prisonIsland} per person`,
    bestFor: "Families and a half-day outing",
    bestTime: "Morning, weather permitting",
    difficulty: "Easy",
    kidsOk: true,
    href: "/zanzibar/activities/prison-island",
    coastTags: ["stone-town"],
  },
  {
    slug: "jozani-forest",
    title: "Jozani Forest and mangroves",
    short: "Walk with a ranger to look for red colobus monkeys, then visit the mangrove boardwalk.",
    longWhat: "A ranger-guided forest visit introduces the island's red colobus and a wooden walkway through mangrove habitat.",
    duration: "2 to 3 hours",
    from: ACTIVITY_FROM_PRICES.jozaniForest,
    pricedLabel: `From US$${ACTIVITY_FROM_PRICES.cookingClass} per person`,
    bestFor: "Nature, wildlife and families",
    bestTime: "Early morning or late afternoon",
    difficulty: "Easy",
    kidsOk: true,
    href: "/zanzibar/activities/jozani-forest",
    coastTags: ["east", "anywhere"],
  },
  {
    slug: "mnemba-snorkel",
    title: "Mnemba Atoll snorkelling",
    short: "Join a guided boat trip to reef sites around Mnemba, about 3 km off Zanzibar's north-east coast.",
    longWhat: "The private island is not open to visitors, so snorkelling takes place from the boat in surrounding waters. Trips may depart from Matemwe or Nungwi, depending on local arrangements and sea conditions.",
    duration: "4 to 5 hours",
    from: ACTIVITY_FROM_PRICES.snorkelDay,
    pricedLabel: `From US$${ACTIVITY_FROM_PRICES.snorkelDay} per person`,
    bestFor: "Confident swimmers and reef life",
    bestTime: "Morning, weather permitting",
    difficulty: "Moderate",
    kidsOk: true,
    href: "/zanzibar/activities/snorkeling-mnemba-atoll",
    coastTags: ["north", "north-east"],
  },
  {
    slug: "sunset-dhow",
    title: "Sunset dhow cruise",
    short: "Sail on a traditional wooden dhow as the evening light changes.",
    longWhat: "A dhow is a traditional sailing vessel. A cruise usually follows a coastal route, with refreshments and safety arrangements depending on the operator.",
    duration: "2 to 3 hours",
    from: ACTIVITY_FROM_PRICES.sunsetDhow,
    pricedLabel: `From US$${ACTIVITY_FROM_PRICES.sunsetDhow} per person`,
    bestFor: "Couples, families and an unhurried evening",
    bestTime: "Late afternoon",
    difficulty: "Easy",
    kidsOk: true,
    href: "/zanzibar/activities/sunset-dhow-cruise",
    coastTags: ["north", "stone-town", "east"],
  },
  {
    slug: "seaweed-and-village",
    title: "Seaweed and village visit",
    short: "Learn how seaweed is grown and dried with a local guide and willing hosts.",
    longWhat: "A guide introduces village life and seaweed farming, whose work follows the tides. Visitors should ask before taking photographs and respect active work.",
    duration: "2 to 3 hours",
    from: null,
    pricedLabel: "Ask us for current options",
    bestFor: "Local livelihoods and cultural learning",
    bestTime: "At a suitable tide",
    difficulty: "Easy",
    kidsOk: true,
    href: "/zanzibar/paje-and-jambiani#seaweed",
    coastTags: ["east", "north-east"],
  },
  {
    slug: "cooking-class",
    title: "Swahili cooking class",
    short: "Visit a market, prepare a meal with a local cook and share the finished dishes.",
    longWhat: "A cooking experience can include ingredient shopping, preparation and a shared meal. Confirm dietary needs and the menu before booking.",
    duration: "3 to 4 hours",
    from: ACTIVITY_FROM_PRICES.cookingClass,
    pricedLabel: `From US$${ACTIVITY_FROM_PRICES.jozaniForest} per person`,
    bestFor: "Food lovers and hands-on learners",
    bestTime: "Morning or afternoon",
    difficulty: "Easy",
    kidsOk: true,
    href: "/zanzibar/stone-town#food",
    coastTags: ["stone-town", "anywhere"],
  },
  {
    slug: "kitesurf-windsurf",
    title: "Kitesurfing or windsurfing",
    short: "Take a lesson or arrange equipment with a local water-sports school.",
    longWhat: "Paje is a popular base for wind sports. Lessons, conditions, equipment and safety support should be confirmed directly for your dates and experience.",
    duration: "2 to 4 hours",
    from: null,
    pricedLabel: "Ask us for current options",
    bestFor: "Active travellers and learners",
    bestTime: "When local wind conditions suit",
    difficulty: "Moderate",
    kidsOk: false,
    href: "/zanzibar/paje-and-jambiani#kitesurf",
    coastTags: ["east"],
  },
  {
    slug: "diving",
    title: "Scuba diving",
    short: "Explore a reef dive with a licensed centre and a plan suited to your certification.",
    longWhat: "Dive sites, visibility and conditions vary. Use a properly licensed dive centre and share your certification and experience before confirming a trip.",
    duration: "Half day or full day",
    from: null,
    pricedLabel: "Ask us for current options",
    bestFor: "Certified divers and supervised learners",
    bestTime: "Weather and sea dependent",
    difficulty: "Moderate",
    kidsOk: false,
    href: null,
    coastTags: ["north", "north-east", "east"],
  },
  {
    slug: "kizimkazi-dolphins",
    title: "Kizimkazi coastal boat trip",
    short: "Ask about a responsible coastal trip that does not chase or crowd dolphins.",
    longWhat: "Wild dolphins are not guaranteed. We only recommend an operator after checking that its viewing practice keeps distance and does not pursue animals.",
    duration: "Half day",
    from: null,
    pricedLabel: "Ask us for current options",
    bestFor: "Wildlife viewing with realistic expectations",
    bestTime: "Weather and operator dependent",
    difficulty: "Moderate",
    kidsOk: true,
    href: null,
    coastTags: ["south"],
  },
  {
    slug: "the-rock-and-michamvi",
    title: "Michamvi coast and dining",
    short: "Explore the Michamvi peninsula and confirm current dining access and transport.",
    longWhat: "The peninsula offers coastal scenery and changing tides. Ask about access, reservations, transfers and the day's conditions before planning around a meal.",
    duration: "Half day or evening",
    from: null,
    pricedLabel: "Ask us for current options",
    bestFor: "A special meal and an east-coast outing",
    bestTime: "Confirm tide and reservation details",
    difficulty: "Easy",
    kidsOk: true,
    href: null,
    coastTags: ["east"],
  },
  {
    slug: "snorkeling-mnemba-atoll",
    title: "Mnemba Atoll snorkelling",
    short: "Join a guided boat trip to reef sites near Mnemba Island, about 3 km off Zanzibar's north-east coast.",
    longWhat: "Matemwe is often the closest departure area, while trips also operate from Nungwi when conditions and local arrangements allow. The private island is not open to visitors, so snorkelling takes place from the boat in surrounding waters.",
    duration: "About 4 to 5 hours door to door",
    from: ACTIVITY_FROM_PRICES.snorkelDay,
    pricedLabel: `From US$${ACTIVITY_FROM_PRICES.snorkelDay} per person`,
    bestFor: "Confident swimmers, older children and guided beginners",
    bestTime: "Morning, usually June to October",
    difficulty: "Moderate",
    kidsOk: true,
    href: "/zanzibar/activities/snorkeling-mnemba-atoll",
    coastTags: ["north", "north-east"],
  },
  {
    slug: "sunset-dhow-cruise",
    title: "Zanzibar sunset dhow cruise",
    short: "Watch the western sky change colour from a traditional wooden sailing boat.",
    longWhat: "A dhow is a traditional vessel with a triangular sail. Sunset trips generally operate from the north-west coast or Stone Town, with boat, refreshments and safety arrangements confirmed for the date.",
    duration: "About 2 to 3 hours",
    from: ACTIVITY_FROM_PRICES.sunsetDhow,
    pricedLabel: `From US$${ACTIVITY_FROM_PRICES.sunsetDhow} per person`,
    bestFor: "Couples, families with older children and relaxed evenings",
    bestTime: "Dry months, late afternoon",
    difficulty: "Easy",
    kidsOk: true,
    href: "/zanzibar/activities/sunset-dhow-cruise",
    coastTags: ["north", "stone-town"],
  },
  {
    slug: "safari-blue",
    title: "Menai Bay full-day sea trip",
    short: "Spend a full day around Menai Bay, with a sandbank, snorkelling, a lagoon and a meal when included by the operator.",
    longWhat: "Safari Blue is a common search name for this style of south-west Zanzibar boat day. The itinerary, food, fees and boat vary, so confirm the written inclusions rather than assuming every trip offers the same stops.",
    duration: "About 7 to 9 hours including transfer",
    from: ACTIVITY_FROM_PRICES.safariBlue,
    pricedLabel: `From US$${ACTIVITY_FROM_PRICES.safariBlue} per person`,
    bestFor: "A full day on the water, sandbank time and a relaxed lunch",
    bestTime: "Dry months, tide and sea dependent",
    difficulty: "Moderate",
    kidsOk: true,
    href: "/zanzibar/activities/safari-blue",
    coastTags: ["south", "stone-town"],
  },
];

export const SPICES = [
  { name: "Cloves", what: "Dried flower buds from an evergreen tree.", aroma: "Warm, sweet and intensely aromatic.", use: "Rice, tea and marinades.", harvest: "Usually harvested roughly July to September." },
  { name: "Nutmeg and mace", what: "Nutmeg is the seed; mace is its lacy red covering.", aroma: "Nutmeg is warm and sweet; mace is lighter.", use: "Savoury dishes and drinks.", harvest: "Harvest timing varies by crop and farm." },
  { name: "Cinnamon", what: "Fragrant inner bark harvested from a tree.", aroma: "Sweet, woody and gently warming.", use: "Tea, rice and spice blends.", harvest: "Harvest timing varies by crop and farm." },
  { name: "Black pepper", what: "A climbing vine produces familiar peppercorns.", aroma: "Sharp, earthy and warm.", use: "Whole or ground in cooking.", harvest: "Harvest timing varies by crop and farm." },
  { name: "Cardamom", what: "A green pod containing small aromatic seeds.", aroma: "Floral, citrusy and warm.", use: "Coffee, tea and rice.", harvest: "Harvest timing varies by crop and farm." },
  { name: "Vanilla", what: "An orchid vine produces long pods after pollination.", aroma: "Soft, sweet and floral.", use: "Desserts and drinks.", harvest: "Pods are often visible roughly September to December." },
  { name: "Turmeric", what: "A golden underground rhizome in the ginger family.", aroma: "Earthy and mildly bitter.", use: "Curries and rice.", harvest: "Harvest timing varies by crop and farm." },
  { name: "Ginger", what: "A fragrant rhizome used fresh or dried.", aroma: "Bright, peppery and warming.", use: "Tea, marinades and sauces.", harvest: "Harvest timing varies by crop and farm." },
  { name: "Lemongrass", what: "A tall aromatic grass with a citrus-scented stem.", aroma: "Fresh, lemony and herbal.", use: "Tea, broths and marinades.", harvest: "Harvest timing varies by crop and farm." },
  { name: "Tamarind", what: "A pod with tangy, sticky fruit pulp.", aroma: "Sour, fruity and slightly sweet.", use: "Sauces and drinks.", harvest: "Harvest timing varies by crop and farm." },
  { name: "Ylang-ylang", what: "A tropical tree with flowers used for fragrance.", aroma: "Floral and sweet.", use: "Perfume and scented products.", harvest: "Availability depends on the farm and season." },
] as const;

export const ZANZIBAR_CLIMATE = [
  { month: "January", air: "hot", rain: "dry", sea: "calm", note: "Hot, sunny weather is common, and the sea is warm." },
  { month: "February", air: "hot", rain: "dry", sea: "calm", note: "A hot, bright month before the long rains begin." },
  { month: "March", air: "hot", rain: "long rains", sea: "variable", note: "The long rains begin, with humidity and heavier showers later in the month." },
  { month: "April", air: "warm", rain: "long rains", sea: "variable", note: "April is usually among the wettest months, with quieter beaches." },
  { month: "May", air: "warm", rain: "long rains", sea: "variable", note: "Rain can continue, though sunny intervals still happen." },
  { month: "June", air: "warm", rain: "dry", sea: "calm", note: "Drier weather and cooler evenings start the comfortable season." },
  { month: "July", air: "warm", rain: "dry", sea: "calm", note: "A popular dry-season month with steady breezes." },
  { month: "August", air: "warm", rain: "dry", sea: "calm", note: "Dry conditions are common, and the island can be busy." },
  { month: "September", air: "warm", rain: "dry", sea: "calm", note: "Comfortable evenings and generally settled beach weather." },
  { month: "October", air: "hot", rain: "dry", sea: "calm", note: "Warm weather continues before the short rains." },
  { month: "November", air: "hot", rain: "short rains", sea: "variable", note: "Brief showers bring greener scenery, often with sunny spells." },
  { month: "December", air: "hot", rain: "dry", sea: "calm", note: "Hot and busy, especially around Christmas and New Year." },
] as const;

export const ZANZIBAR_FAQS = {
  hub: [
    { q: "How many days do I need in Zanzibar?", a: "Three to four nights gives you a useful first visit, while five to seven nights lets you combine Stone Town with a beach stay without rushing. Many travellers spend one or two nights in Stone Town before continuing to a coast." },
    { q: "Is Zanzibar part of Tanzania, and do I need a separate visa?", a: `Zanzibar is part of the United Republic of Tanzania, and the same Tanzania e-visa applies. ${VISITOR_INSURANCE_COPY}` },
    { q: "Which is better, the north or the east coast?", a: "The north-west coast is generally easier for swimming across tide changes and is known for sunsets and livelier evenings. The east coast has broad tidal flats, wind sports and village life, so compare the coast guides to decide which rhythm suits you." },
    { q: "When is the best time to go?", a: "June to October and December to February are generally drier and popular. March to May brings the long rains, while November has shorter showers; weather and hotel opening dates vary." },
    { q: "Can I swim at any time?", a: "The north-west coast is usually more suitable for swimming across tide changes. On the east coast, the sea retreats far at low tide, so follow local advice and plan around the tide." },
    { q: "Is Zanzibar safe for women travelling alone?", a: "Many solo travellers visit Zanzibar, but no destination can be guaranteed risk-free. Dress respectfully in towns, avoid isolated beaches at night, use arranged transport and ask us about well-reviewed accommodation options for your dates." },
    { q: "Can I combine Zanzibar with a safari or Kilimanjaro?", a: "Yes, many travellers finish a safari or climb with time on the island. We can coordinate the transfers and domestic connection and confirm the schedule in a written itinerary." },
    { q: "What is not included in your Zanzibar prices?", a: "The estimates exclude flights or ferry tickets, visa and mandatory visitor insurance, your own travel insurance, meals not listed, drinks, tips and optional activities. The final written quote confirms each inclusion and exclusion." },
  ],
  stoneTown: [
    { q: "How long should I spend in Stone Town?", a: "One night gives you an evening and a morning walk, while two nights allow time for a spice farm or Prison Island. Choose three nights if food, history and unplanned wandering are central to your visit." },
    { q: "Is Stone Town safe at night?", a: "The main lanes are generally busy around popular evening areas, but use ordinary city awareness and stay on lit routes after dark. Keep valuables secure and use a driver if you are unsure of the route." },
    { q: "What should I wear in Stone Town?", a: "Zanzibar is mostly Muslim, so covering your shoulders and knees in town and villages is a respectful choice for all visitors. Swimwear is appropriate at the beach and hotel pool." },
    { q: "Do I need a guide?", a: "You can explore independently, but a local guide can explain the buildings, trade history and living culture behind what you see. A guide is especially useful for understanding the former slave market site with care." },
    { q: "Is the former slave market site suitable for children?", a: "The visit explains a painful part of the island's history and includes memorials and former holding chambers. Consider your child's age and readiness, and allow time for questions and a quiet conversation afterward." },
    { q: "Can I visit the House of Wonders?", a: "The building has had restoration work and access can change. Ask us to check current access before you plan around an interior visit." },
    { q: "What food should I try?", a: "Try a local dish such as urojo, pilau, grilled seafood or Zanzibar pizza, and ask about ingredients if you have dietary needs. Busy stalls and established eateries are a practical starting point." },
  ],
  north: [
    { q: "Can I swim at low tide in Nungwi and Kendwa?", a: "These north-west beaches generally remain swimmable across tide changes, unlike much of the east coast. Local conditions, boat traffic, rocks and wind still matter, so follow beach and hotel guidance." },
    { q: "Should I stay in Nungwi or Kendwa?", a: "Nungwi has a village feel, more dining and activity choices, and busier stretches of beach. Kendwa is known for a wider west-facing beach and sunset views; ask us about noise and exact beach access at your accommodation." },
    { q: "How far is the north coast from Stone Town?", a: "The drive usually takes around one to one and a half hours, depending on traffic, route and the exact hotel. We confirm your transfer time for the travel date." },
    { q: "Is a Mnemba snorkel trip worth considering?", a: "It can be a rewarding way to see reef fish and coral when sea conditions are suitable. The trip is weather-dependent, and the island itself is private, so visitors should follow the boat operator's rules." },
    { q: "When is the Kendwa full moon party?", a: "A beach party is usually held around the full moon, but dates and arrangements can change. Ask us to check your travel dates, and choose accommodation away from the party area if you prefer quiet." },
    { q: "What is the north coast like during the rains?", a: "Rain showers can be brief or heavier, especially during the long rains, and sea conditions can affect boat trips. The island remains warm, but check hotel opening dates and excursion availability for your month." },
    { q: "Is the north coast good for families and honeymooners?", a: "It can suit both, with beach access, boat trips and a choice of quieter or more social accommodation. Tell us about ages, swimming confidence and your preferred evening atmosphere so we can suggest a suitable area." },
  ],
  east: [
    { q: "Can I swim at low tide on the east coast?", a: "At low tide, the sea can retreat a long way across the shallow reef flat. Plan swimming for higher water, wear reef shoes when walking and follow your hotel's local advice." },
    { q: "Is Paje too windy for sunbathing?", a: "Wind is part of Paje's appeal for kitesurfing and windsurfing, but it can make some beach days breezy and blow sand. Choose calmer periods or a sheltered pool area if lounging in still air is your priority." },
    { q: "Which coast is better for kitesurfing, and when?", a: "Paje is a well-known base for kitesurfing because of its lagoon and seasonal winds. Wind patterns vary, so ask a local school about conditions and lessons for your dates." },
    { q: "Is the east coast good for families?", a: "It can work well for families who are comfortable planning around tides. Reef shoes, sun protection, shade breaks and close attention to local swimming advice are important." },
    { q: "Is it quiet at night?", a: "Evenings are generally more low-key than the north coast, although Paje has cafes and some nightlife. Jambiani is often a quieter base, depending on the exact property and season." },
    { q: "How far is the east coast from Stone Town and the airport?", a: "The drive is often around an hour, but the exact journey depends on the village, traffic and transfer route. We confirm travel timing for your accommodation and departure." },
    { q: "Should I choose Paje or Jambiani?", a: "Paje is more social and has a larger choice of kite schools and cafes. Jambiani is a longer village with a quieter feel and visible seaweed farming; the best fit depends on how active or quiet you want your stay to be." },
  ],
  matemwe: [
    { q: "Where are Matemwe and Kigomani and how far from Stone Town?", a: "They are neighbouring villages on Unguja's north-east coast. A private transfer usually takes a little over an hour from Stone Town or the airport, but route, traffic and exact hotel location affect the time, so confirm it for your stay." },
    { q: "Is Matemwe good for swimming?", a: "Swimming follows the tide, as it does along much of the east coast. At higher water, the sea reaches closer to shore; at low water it can retreat across the reef flat, so ask the hotel about its beach and the day's conditions." },
    { q: "Matemwe or Nungwi, which is better?", a: "Matemwe and Kigomani are generally quieter, with village life and a more secluded feel. Nungwi and Kendwa have more evening activity and swimming that is usually easier to plan across tide changes. The better choice depends on your preferred pace and beach conditions." },
    { q: "Can I snorkel Mnemba from Matemwe?", a: "Matemwe is a common departure area for boat trips to reef sites around Mnemba, subject to weather, sea conditions and operator arrangements. The island is private, so visitors should not expect to land there." },
    { q: "Is it good for families, couples and honeymooners?", a: "It can suit families and couples who value a slower beach stay and are comfortable planning around tides. Ask about the exact property's beach access, facilities, transfer time and how secluded it is before choosing." },
    { q: "Is there nightlife?", a: "Evenings are generally quieter than Nungwi, with most guests dining at their accommodation or arranging a transfer. Ask about nearby options if you want restaurants or nightlife within walking distance." },
    { q: "When is the best time to visit?", a: "June to October is generally drier and comfortable, while December to February is hotter. March to May brings the long rains and some properties may close; November has shorter showers. Confirm current hotel openings and weather expectations." },
  ],
  activities: [
    { q: "What are the best things to do in Zanzibar?", a: "Popular choices include a Stone Town walk, a spice farm visit, Changuu Island, Jozani Forest, Mnemba-area snorkelling and a sunset dhow cruise. Choose based on your interests, coast, fitness, weather and the time you have." },
    { q: "How many days do I need to do the main activities?", a: "Three to five days lets many visitors combine Stone Town with a few half-day activities and beach time. Add days if you want both coasts, a full-day boat trip or a slower pace." },
    { q: "Can I do the spice tour and Jozani on the same day?", a: "Yes, they can make a full day when transfers and timings work. Start early, confirm farm and park access, and leave time for lunch and the drive to your coast." },
    { q: "What can I do on a rainy day?", a: "Consider a Stone Town walk between showers, a cooking class, a covered cafe or a spice visit if the paths are safe. Boat trips and some outdoor activities may need to move." },
    { q: "Which activities suit children and older travellers?", a: "A short guided town walk, a spice farm and some forest visits can suit a range of ages, depending on mobility, heat and interest. Boat trips require attention to sea conditions and safe boarding." },
    { q: "Do I need to book in advance?", a: "Booking ahead helps with private transport, preferred guides and busy travel periods. Weather-dependent trips should still be reconfirmed close to the day." },
    { q: "What is included in your activity prices?", a: "The displayed prices are modelled estimates for guided experiences and private transport, with fees where noted. Exact inclusions, group size, meals and current rates are confirmed in your written quote." },
  ],
  spice: [
    { q: "How long does a Zanzibar spice tour take?", a: "Allow about three to four hours including the drive from Stone Town. The walk on the farm itself is usually shorter, and lunch or a longer transfer adds time." },
    { q: "How much does a Zanzibar spice tour cost?", a: `Our modelled estimate starts from US$${ACTIVITY_FROM_PRICES.spiceFarm} per person for a small guided experience with private transport. Lunch, distance, farm arrangements and group size can change the quote.` },
    { q: "Is the spice tour worth it?", a: "It can be worthwhile if you enjoy food, plants and learning how spices grow. It may feel less engaging if you expect a large plantation or a museum-style visit, so ask what the particular farm experience includes." },
    { q: "Is lunch included?", a: "Lunch is not automatically included. Some longer visits offer a home-style meal for an additional cost, so confirm the menu, dietary options and total duration before booking." },
    { q: "What is the best time of year?", a: "Morning visits are cooler and easier for walking. June to October is generally more comfortable; during rains, paths can be muddy, so wear shoes with grip and confirm conditions." },
    { q: "Is it suitable for children and older people?", a: "Many visitors can join because the walk is usually gentle, but paths may be uneven, muddy or exposed to heat. Tell us about mobility needs and ask about shade and rest stops." },
    { q: "Which spices will I see?", a: "Farms may show cloves, cinnamon, pepper, cardamom, vanilla, turmeric, ginger and other plants, plus seasonal fruit. What is visible depends on the farm and time of year." },
    { q: "Do I need to buy anything?", a: "No. Buying spices or crafts is optional. If you choose to shop, compare products and check your own country's rules for bringing plant and food items home." },
  ],
  prisonIsland: [
    { q: "Why is it called Prison Island if there were no prisoners?", a: "The name comes from prison buildings constructed on Changuu Island in the 1890s. They were never used to hold prisoners, and the island later served as a quarantine station." },
    { q: "How long is the boat ride?", a: "The crossing usually takes about 20 to 30 minutes each way from the Stone Town waterfront, depending on the boat and sea conditions. Confirm the meeting point and timing for your trip." },
    { q: "How much does it cost?", a: `Our modelled estimate starts from US$${ACTIVITY_FROM_PRICES.prisonIsland} per person for a private trip. Boat, entry, group size and any meal or snorkel equipment affect the final confirmed price.` },
    { q: "Can you touch and feed the tortoises?", a: "Follow sanctuary staff guidance. Feeding or touching may be permitted under supervision, but do not assume it is allowed, and never sit on shells, pull at an animal or feed it without permission." },
    { q: "Is it worth visiting?", a: "It is an easy half-day with history, a beach and a tortoise sanctuary. Some visitors value the calm boat trip; others prefer a wilder snorkel experience or more time in Stone Town." },
    { q: "Can I snorkel there?", a: "There may be snorkelling near the beach when sea conditions permit, but it is not generally comparable to a dedicated reef trip. Do not stand on coral and confirm equipment availability before you go." },
    { q: "Is it suitable for children?", a: "It can suit families, but boat boarding, sun exposure and animal rules need attention. Keep children close and follow staff directions around the tortoises." },
    { q: "What is the best time of day to go?", a: "Morning is often a practical choice for cooler conditions and an earlier return, but boat schedules and weather vary. Confirm the plan with your operator." },
  ],
  jozani: [
    { q: "What is special about Jozani Forest?", a: "Jozani Chwaka Bay National Park protects forest and mangrove habitats on Unguja and is a key place to see the island's red colobus monkey. A ranger-led walk explains the habitat and visitor rules." },
    { q: "How close can I get to the red colobus monkeys?", a: "Stay at least about three metres away and follow the ranger's instructions. This protects both visitors and monkeys and keeps the animals from being crowded." },
    { q: "How long does a visit take?", a: "Most visitors allow two to three hours for the forest walk and mangrove boardwalk. Transfer time is additional and depends on where you are staying." },
    { q: "How much does it cost?", a: `Our modelled estimate starts from US$${ACTIVITY_FROM_PRICES.jozaniForest} per person with private transport and park fees. Exact inclusions and current fees are confirmed in the written quote.` },
    { q: "What is the best time of day?", a: "Early morning or late afternoon is often more comfortable, and monkeys may be active at different times. Sightings are likely on many visits but never guaranteed." },
    { q: "Is Jozani worth it if I have been on safari?", a: "It can still be worthwhile because the red colobus is unique to Unguja and the visit includes forest and mangrove habitat. If time is short, compare it with other activities you want to do." },
    { q: "Can children visit?", a: "Children can visit with an accompanying adult who helps them stay on paths, keep a calm voice and maintain distance from wildlife. Consider the walking distance and heat for your family." },
    { q: "Are there any dangers or things to avoid?", a: "Stay on marked paths, do not feed or touch monkeys, and avoid flash photography. Wear closed shoes, use insect protection and follow the ranger's advice." },
  ],
  mnemba: [
    { q: "Where is Mnemba Atoll?", a: "Mnemba is a small private island about 3 km off Zanzibar's north-east coast, surrounded by reef sites visited by boat. Trips commonly depart from Matemwe and may also run from Nungwi, depending on the operator." },
    { q: "Can visitors land on Mnemba Island?", a: "No. The island is private and is not open to visitor landings. A snorkel trip visits surrounding reef sites from the boat." },
    { q: "How long is a Mnemba snorkel trip?", a: "Allow roughly 4 to 5 hours door to door for a typical half-day outing, including transfers. The route and time on the water depend on the departure point, operator and sea conditions." },
    { q: "How much does Mnemba snorkelling cost?", a: `Our planning estimate starts from US$${ACTIVITY_FROM_PRICES.snorkelDay} per person with a guided boat trip and stated conservation fee included. This is not a supplier-confirmed rate; ask for the written inclusions and current price before booking.` },
    { q: "Can I see turtles or dolphins?", a: "Green turtles may be seen around the reef, and dolphins may be encountered in the wider area, but wildlife sightings are never guaranteed. Choose an operator that keeps distance, does not chase animals and does not promise an encounter." },
    { q: "When is the best time to snorkel Mnemba?", a: "Morning trips are common, and June to October is generally drier. Wind, visibility, tides and sea state change through the year, so the operator should confirm conditions before departure." },
    { q: "Do I need to be a strong swimmer?", a: "Open-water snorkelling requires comfort in the sea. Tell the operator your ability, confirm that correctly fitting life jackets or flotation aids are available, and do not enter the water if you feel unsafe." },
    { q: "Can children join a Mnemba boat trip?", a: "Children may be able to join, depending on age, swimming confidence, boat access and conditions. Confirm the operator's minimum age, safety equipment and supervision plan for your family." },
  ],
  sunsetDhow: [
    { q: "What is a dhow?", a: "A dhow is a traditional wooden sailing vessel associated with the western Indian Ocean. Modern sunset outings can use different boats and arrangements, so confirm the actual vessel and operator." },
    { q: "How long does a sunset dhow cruise take?", a: "Many trips take about 2 to 3 hours, including boarding and return. The meeting point, route and departure time depend on the coast, tide and operator." },
    { q: "Where do sunset dhow cruises depart from?", a: "Common departure areas include Stone Town and the north-west coast. Your exact hotel, transfer arrangements and the operator's current route determine the best option." },
    { q: "How much does a Zanzibar dhow cruise cost?", a: `Our indicative starting estimate is US$${ACTIVITY_FROM_PRICES.sunsetDhow} per person. Boat type, group size, transfers, refreshments and any fees can change the total, so confirm all inclusions in writing.` },
    { q: "Are food and drinks included?", a: "Not always. Some operators offer water, soft drinks or snacks, while others charge separately. Ask what is included and mention dietary needs before confirming." },
    { q: "Is a dhow cruise safe for children?", a: "It can suit families when the boat, boarding and weather are appropriate. Confirm child life jackets, adult supervision, toilet access and how the crew handles changing sea conditions." },
    { q: "What happens if the weather is poor?", a: "The operator may delay, change the route or cancel if conditions are unsuitable. Keep your plans flexible and confirm the refund or rescheduling terms before paying." },
  ],
  safariBlue: [
    { q: "What is Safari Blue in Zanzibar?", a: "Safari Blue is often used as a search term for a full-day boat outing around Menai Bay, in south-west Zanzibar. The itinerary can include a sandbank, snorkelling, a lagoon and a meal, but stops vary by operator and conditions." },
    { q: "Is Safari Blue a wildlife safari?", a: "No. It is a sea day by boat, not a land-based wildlife drive. The name can be confusing, so confirm the route and activities before booking." },
    { q: "How long does the Menai Bay trip take?", a: "Plan for about 7 to 9 hours including transfer time. Departure, tide, weather, the route and operator schedule can change the length of the day." },
    { q: "What is included in the trip?", a: "Some outings include a boat, snorkelling equipment, a sandbank stop, a lagoon visit and lunch, while other inclusions vary. Check the written quote for transport, conservation fees, food, drinks and equipment." },
    { q: "How much does a Safari Blue style trip cost?", a: `Our indicative estimate starts from US$${ACTIVITY_FROM_PRICES.safariBlue} per person. The rate is a planning figure, not a supplier-confirmed offer, and the final price depends on group size, transfer and confirmed inclusions.` },
    { q: "Is the boat day suitable for children?", a: "It may suit families who are comfortable with a long day on the water. Confirm child life jackets, shade, toilet access, boat boarding and the operator's age guidance before booking." },
    { q: "Can the trip run in any weather?", a: "No. Wind, tide, visibility and sea conditions affect the route and whether an outing should operate. Follow the operator's advice and keep a land-based alternative in mind." },
    { q: "Will I definitely see dolphins?", a: "No wildlife sighting is guaranteed. Choose an operator that does not chase, surround or feed dolphins, and do not enter the water with wild animals." },
  ],
  whereToStay: [
    { q: "Which part of Zanzibar is best to stay in?", a: "Stone Town suits history and food, the north-west is often easier to plan for swimming and sunsets, and the east coast suits travellers who enjoy tidal flats, wind sports and village life. The best fit depends on your priorities and exact property." },
    { q: "Is it better to stay in Stone Town or on the beach?", a: "Stone Town offers historic lanes, local food and convenient arrival logistics, but it is not a beach base. A beach stay gives you time by the water, so many first-time visitors combine one or two town nights with a coast." },
    { q: "Nungwi or Paje: which is better?", a: "Nungwi is generally easier to plan for swimming across tide changes and offers more evening activity. Paje is known for wind sports, tidal flats and a village atmosphere. Neither is universally better." },
    { q: "Where is best for a honeymoon?", a: "Many couples combine Stone Town with a quieter north or north-east coast stay. Check privacy, dining, beach access and transfer needs, and confirm the exact room rather than assuming a sea view or private pool." },
    { q: "Where is best for families?", a: "The best area depends on children's ages, swimming confidence, beach access, shade, room layout and how much driving you prefer. Ask the property about stairs, pool facilities, nearby services and the exact shoreline." },
    { q: "Where is best for kitesurfing?", a: "Paje is a popular base for kitesurfing, with seasonal winds and a lagoon. Wind conditions vary, so confirm lesson availability and safety arrangements with a local school for your dates." },
    { q: "How many nights do I need?", a: "A first visit often works well with one or two nights in Stone Town and four or five nights on a beach coast. Add time if you want to explore both north and east or keep a slower pace." },
    { q: "Is it cheaper to stay in the low season?", a: "Accommodation may cost less in March to May and November, but rates and hotel opening dates vary. Some small properties close during the heavier rains, so check the exact dates before choosing." },
  ],
  safariBeach: [
    { q: "Should I visit Zanzibar before or after a Tanzania safari?", a: "Most travellers visit Zanzibar after the safari, which avoids returning to the mainland between the island and an international flight. The best order depends on your flight dates, route and how much rest you want at the end." },
    { q: "How many days do I need to combine safari and beach?", a: "Seven days is a brisk outline, while ten to fourteen days allows more time for park drives and the island. Your route, arrival time and flight connections affect what is realistic." },
    { q: "Is there a direct flight from the Serengeti to Zanzibar?", a: "Some scheduled or light-aircraft routes may connect the northern safari circuit with Zanzibar, but service and schedules change. Confirm the operating date, luggage allowance, departure airstrip and backup plan before booking." },
    { q: "What luggage can I take on the safari flight?", a: "Small aircraft often have strict weight and soft-bag limits. Ask the airline or operator for the current allowance, including camera equipment and hand luggage, before you pack." },
    { q: "When is the best time for both safari and Zanzibar?", a: "June to October is generally a popular dry period for both, while December to February is often hotter. Wildlife movement, rain and sea conditions vary, so choose dates around your priorities rather than a guaranteed sighting." },
    { q: "Can I travel during the long rains?", a: "Yes, but March to May can bring heavier rain, changed park conditions and reduced hotel availability on the island. Check the exact accommodation opening dates and keep weather-dependent plans flexible." },
    { q: "How many nights should I spend in Zanzibar after a safari?", a: "Three nights can provide a short reset, while four or more nights gives more time for Stone Town and the coast. Add time if you want to explore both north and east or avoid a rushed transfer." },
    { q: "Do I need a separate Zanzibar visa or insurance?", a: `Zanzibar is part of the United Republic of Tanzania, and the same Tanzania e-visa applies. ${VISITOR_INSURANCE_COPY}` },
    { q: "Can I fly home from Zanzibar after a safari?", a: "Yes, if your international flight departs from Zanzibar or you have a confirmed connection from the island. Leave an overnight buffer when a missed domestic flight could affect your long-haul departure." },
  ],
  honeymoon: [
    { q: "How many nights are ideal for a Zanzibar honeymoon?", a: "Seven nights allows time for Stone Town, a coast stay and a few guided experiences. Add nights if you want both north and east coasts or a slower schedule." },
    { q: "Which Zanzibar coast is most romantic?", a: "The north or north-east can suit couples who want easier swimming and a quieter stay, while the east coast offers tidal scenery and village life. The exact property, beach access and privacy matter more than a single coast label." },
    { q: "Is Zanzibar good for a honeymoon after safari?", a: "Yes. A beach stay can follow a mainland safari, but check the domestic flight, baggage limit and airport transfer before confirming the international departure." },
    { q: "When should we plan a Zanzibar honeymoon?", a: "June to October and December to February are generally drier and popular. March to May brings the long rains and some properties may close, so confirm the exact dates and hotel opening status." },
    { q: "Can we arrange a private dinner or special room?", a: "You can request a private meal, room decoration or upgrade, but these are not included unless the written quote says so. Confirm the property's current offer, location, price and availability before relying on it." },
    { q: "Are the honeymoon package prices per couple?", a: "The displayed two-person prices are per person sharing in US dollars. Room category, season, availability and any requested extras affect the final quote." },
    { q: "Can we swim together at low tide?", a: "Tides affect much of Zanzibar, especially the east coast where the sea can retreat across a broad reef flat. Ask your accommodation about the day's conditions and plan swimming for suitable water levels." },
    { q: "Do we need a separate visa or visitor insurance for Zanzibar?", a: `Zanzibar is part of the United Republic of Tanzania, and the same Tanzania e-visa applies. ${VISITOR_INSURANCE_COPY}` },
    { q: "What should we pack for a Zanzibar honeymoon?", a: "Bring light clothing, sun protection, reef-safe swimming items, a light cover-up for towns and villages, and modest attire for Stone Town. Pack prescriptions and travel documents in your hand luggage." },
  ],
  packages: [
    { q: "What Zanzibar packages are available?", a: "The five land itineraries range from a 5-day beach break to an 8-day honeymoon and a 10-day island tour. They combine accommodation, private island transfers and listed guided activities, with options for north, east or mixed-coast stays." },
    { q: "Do your Zanzibar packages include flights?", a: "No. Flights or ferry tickets are not included because routes and fares change, but we can help you plan the connection. The land package begins when you arrive in Zanzibar." },
    { q: "What is the difference between mid-range and luxury?", a: "Mid-range uses comfortable stays selected for location and practical facilities. Luxury may include higher-end boutique or beachfront rooms and more refined excursions; we confirm the actual property and room in your quote." },
    { q: "When is the cheapest time to go?", a: "March to May and November are generally lower season, and prices may be lower. Weather, property openings and exact rates vary, so we confirm availability for your dates." },
    { q: "Can I change the hotel or the number of nights?", a: "Yes. You can request a different coast, accommodation style or trip length. We will confirm how the changes affect transport, activities, availability and price." },
    { q: "Are the prices per person?", a: "Yes. Prices are per person sharing in US dollars. Solo travellers may pay more because room costs are not shared, while a four-person group shares some vehicle costs." },
    { q: "How many people do I need?", a: "You can enquire as a solo traveller, couple, family or group. We show estimates for one, two and four travellers, then confirm a suitable arrangement in your written quote." },
    { q: "Can I add a safari or Kilimanjaro climb?", a: "Yes. We can coordinate the island stay after a safari or climb, subject to flight schedules and transfer timing. See the relevant combination guide and ask us to confirm the connection for your dates." },
    { q: "What is not included?", a: "Flights or ferry tickets, Tanzania e-visa, mandatory visitor health insurance, your own travel insurance, unlisted meals, drinks, tips and optional activities are not included. The written quote lists the confirmed details." },
  ],
} as const;

// TODO(CONFIRM): verify month-by-month rainfall and sea-state descriptions with a local operator before publication. Do not display temperature numbers without checking current sources.
