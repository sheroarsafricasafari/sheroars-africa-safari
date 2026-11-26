export type Season = "high" | "low";
export type Tier = "midRange" | "luxury";
export type Travellers = 1 | 2 | 4;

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
    includedActivities: ["Stone Town walking tour", "Spice farm visit", "Prison Island", "Mnemba snorkel", "Sunset dhow cruise", "Jozani Forest", "East-coast snorkel or dhow day", "Village and seaweed visit"],
    itinerary: [
      { day: 1, title: "Arrive in Stone Town", description: "Meet your driver and settle into your Stone Town stay. Walk the waterfront in the evening and visit the food market if it is operating on your travel date.", overnight: "Stone Town" },
      { day: 2, title: "Old town stories", description: "Take a guided walk through the lanes, markets and historic sites. Keep the afternoon free or add a cooking class before dinner.", overnight: "Stone Town" },
      { day: 3, title: "Spice and sea", description: "Visit a spice farm and take a boat to Prison Island, with timings confirmed for your day. Continue north to the beach after the excursions.", overnight: "Nungwi or Kendwa" },
      { day: 4, title: "North-coast beach time", description: "Enjoy an unscheduled day for the beach, swimming and a village walk. Ask locally about conditions before swimming or boating.", overnight: "Nungwi or Kendwa" },
      { day: 5, title: "Mnemba snorkel trip", description: "Set out by boat for a snorkelling excursion in the Mnemba reef area, weather permitting. Your operator confirms the route and departure time.", overnight: "Nungwi or Kendwa" },
      { day: 6, title: "Sunset dhow", description: "Spend the day at your own pace, then sail at golden hour if conditions permit. Drinks and snacks depend on the confirmed operator.", overnight: "Nungwi or Kendwa" },
      { day: 7, title: "Cross to the east", description: "Travel across the island toward the east coast, with a Jozani stop if the timing suits. The night plan is two Stone Town nights, three north-coast nights and four east-coast nights.", overnight: "Paje or Jambiani" },
      { day: 8, title: "Village and seaweed visit", description: "Walk with a local guide to learn about seaweed farming and village life. Keep the afternoon free and check the tide before heading onto the flats.", overnight: "Paje or Jambiani" },
      { day: 9, title: "A final island day", description: "Choose a snorkel or dhow trip, a kitesurf lesson, or an easy beach day, depending on weather and tide. Your team can help arrange an option that suits your group.", overnight: "Paje or Jambiani" },
      { day: 10, title: "Departure", description: "Transfer to the airport or ferry port, allowing time for check-in and the route confirmed for your departure.", overnight: "Departure" },
    ],
    prices: {
      midRange: { high: { 1: 2840, 2: 1810, 4: 1740 }, low: { 1: 2260, 2: 1470, 4: 1400 } },
      luxury: { high: { 1: 7700, 2: 4710, 4: 4610 }, low: { 1: 5820, 2: 3610, 4: 3500 } },
    },
  },
];

export const STAY_RATES_FROM = {
  stoneTown: { midRange: { high: 110, low: 85 }, luxury: { high: 250, low: 190 } },
  beach: { midRange: { high: 125, low: 90 }, luxury: { high: 420, low: 300 } },
  singleTravellerMultiplier: 1.7,
} as const;

export const ACTIVITY_FROM_PRICES = {
  stoneTownWalkingTour: 35,
  spiceFarm: 30,
  prisonIsland: 25,
  jozaniForest: 40,
  snorkelDay: 70,
  sunsetDhow: 45,
  cookingClass: 40,
} as const;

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
} as const;

// TODO(CONFIRM): verify month-by-month rainfall and sea-state descriptions with a local operator before publication. Do not display temperature numbers without checking current sources.
