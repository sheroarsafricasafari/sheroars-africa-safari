import { getPrice, PACKAGES, resolveDays, type DaySegment, type GroupSize, type SeasonKey, type TierKey } from "@/data/kilimanjaro-packages";

export type ComboSegment = {
  id: string;
  kind: "arrival" | "rest" | "safari" | "beach" | "transfer";
  title: string;
  label: string;
  from: string;
  to: string;
  story: string;
  activities: string[];
  meals: string[];
  sleep: string;
  midNote?: string;
  luxNote?: string;
};

export type ComboPlanStep = { type: "seg"; id: string } | { type: "climb" };

export type ComboPackage = {
  slug: string;
  kind: "safari" | "zanzibar";
  name: string;
  tagline: string;
  hook: string;
  bestFor: string;
  whoFor: string;
  climbSlug: string;
  addOn: string;
  totalDays: number;
  highlights: string[];
  plan: ComboPlanStep[];
  pricing: Record<TierKey, Record<SeasonKey, Record<GroupSize, number>>>;
  fromUsd: number;
  recommended?: boolean;
};

const segment = (
  id: string,
  kind: ComboSegment["kind"],
  title: string,
  label: string,
  from: string,
  to: string,
  story: string,
  activities: string[],
  meals: string[],
  sleep: string,
  midNote?: string,
  luxNote?: string,
): ComboSegment => ({ id, kind, title, label, from, to, story, activities, meals, sleep, midNote, luxNote });

export const COMBO_SEGMENTS: ComboSegment[] = [
  segment("arrive", "arrival", "Arrival and Pre-Climb Briefing", "Welcome to Tanzania", "Kilimanjaro International Airport (JRO)", "Your hotel in Moshi or Arusha",
    "Karibu Tanzania. Your driver meets you at the airport with a name board and takes you to your hotel at the foot of the mountain. In the evening your lead guide sits down with you for the gear check and the full briefing: the route, the pace, how altitude works and what to expect on summit night. Anything missing from your kit can be hired or bought in town. Sleep early, because the mountain starts tomorrow.",
    ["Airport meeting and private transfer (about 45 to 90 minutes)", "Hotel check-in and a welcome drink", "17:00 Gear check and route briefing with your lead guide", "19:00 Dinner (own cost unless stated) and an early night"], ["Dinner on request"], "Hotel in Moshi or Arusha",
    "A comfortable three-star hotel with breakfast included.", "A boutique-style hotel with a private room, breakfast and a private briefing."),
  segment("recovery", "rest", "Recovery Day", "Rest, shower, celebrate", "Your Moshi hotel", "Your Arusha hotel",
    "You have earned a slow morning. After a long hot shower and a proper breakfast, you drive to Arusha, the safari capital of Tanzania, with the mountain shrinking in the rear window. The afternoon is yours: a massage for tired legs, a walk through the coffee-country lanes, a first look at your safari vehicle and a relaxed dinner. Your guide briefs you on tomorrow, and your legs will thank you for the extra night's sleep.",
    ["Late breakfast and a hot shower", "Transfer to Arusha (about 1.5 hours)", "Afternoon free: massage, coffee-farm visit or simply rest", "Evening safari briefing with your safari guide"], ["Breakfast", "Dinner"], "Hotel in Arusha",
    "A comfortable hotel with a pool.", "A boutique hotel with a spa and a private dinner."),
  segment("t4a", "safari", "Arusha to Tarangire National Park", "Land of giants", "Arusha", "Tarangire National Park",
    "Your safari starts with an early drive south into the baobab country of Tarangire. The park is famous for its elephants, which gather along the Tarangire River in the dry season, and for the ancient baobab trees that stand like sculpture across the plains. Your guide raises the roof of the vehicle and you spend the day on game drives: elephants, giraffe, zebra and wildebeest, with lion and leopard always possible. Sunset is spent on a quiet ridge before dinner.",
    ["08:00 Depart Arusha", "11:00 Enter Tarangire and begin your game drive", "13:00 Picnic lunch beside the river", "Afternoon game drive", "18:30 Dinner and a night under the stars"], ["Breakfast", "Lunch", "Dinner"], "Lodge or camp near Tarangire"),
  segment("t4b", "safari", "Tarangire to Lake Manyara", "Birds and tree-climbing lions", "Tarangire National Park", "Lake Manyara National Park",
    "A sunrise game drive catches Tarangire at its most active, then you drive north to Lake Manyara, a green jewel at the foot of the Rift Valley escarpment. The groundwater forest is alive with baboons and blue monkeys, and the lake shore turns pink with flamingos in season. Manyara's lions are said to climb trees to escape the heat, so look up as well as ahead. Evening is yours to unwind with the sound of the Rift Valley around you.",
    ["06:30 Early game drive in Tarangire", "10:00 Breakfast and drive to Lake Manyara", "13:00 Lunch and game drive through the forest and along the lake", "18:30 Dinner and a quiet evening"], ["Breakfast", "Lunch", "Dinner"], "Lodge or camp near Lake Manyara"),
  segment("t4c", "transfer", "Lake Manyara to Arusha", "Home along the escarpment", "Lake Manyara", "Arusha (and your onward flight)",
    "A slow breakfast and an optional early walk, then you drive back to Arusha through the Maasai steppe. Your guide drops you at your hotel or the airport with a camera full of memories and a story that begins on the roof of Africa and ends among the elephants.",
    ["Breakfast and relaxed departure", "Optional morning game drive", "Drive back to Arusha, lunch on the way", "Drop-off at your hotel or airport"], ["Breakfast", "Lunch"], "Journey home or an extra night in Arusha"),
  segment("t8a", "safari", "Arusha to Tarangire National Park", "Baobabs and elephants", "Arusha", "Tarangire National Park",
    "Your safari starts with a drive south to Tarangire, the park of giant baobabs and big elephant herds. Your guide takes you along the river and out into the open plains, with a picnic lunch under a tree and the chance to spot lion, leopard and the park's many bird species. By dusk you have already seen more wildlife than you thought possible on day one.",
    ["08:00 Depart Arusha", "11:00 Game drive begins in Tarangire", "13:00 Picnic lunch", "Afternoon game drive and sundowners", "18:30 Dinner"], ["Breakfast", "Lunch", "Dinner"], "Lodge or camp near Tarangire"),
  segment("t8b", "safari", "A Full Day in Tarangire", "Deep in the park", "Tarangire National Park", "Tarangire National Park",
    "A full second day lets you go deeper. Leave at first light for the quieter corners of the park: the Silale swamp, the open plains and the river bends where predators hunt. You return to the lodge for a long lunch and a rest at the hottest hour, then head out again as the light turns gold. A second night here means you never rush the best sightings.",
    ["06:30 Sunrise game drive", "10:00 Breakfast at camp or in the bush", "12:00 Lunch and rest", "15:30 Afternoon game drive", "19:00 Dinner"], ["Breakfast", "Lunch", "Dinner"], "Lodge or camp near Tarangire"),
  segment("t8c", "safari", "Tarangire to Lake Manyara and Karatu", "Rift Valley in a day", "Tarangire National Park", "Karatu (Ngorongoro highlands)",
    "After a last short morning in Tarangire you drive to Lake Manyara National Park for a game drive through the groundwater forest and along the lake. Then the road climbs the Rift Valley escarpment into the cool coffee highlands around Karatu, your base for the crater. The air is fresh, the lodge is quiet and the biggest day of the safari is tomorrow.",
    ["Early morning in Tarangire (optional)", "Drive to Lake Manyara and picnic lunch", "Afternoon game drive in Manyara", "Drive up the escarpment to Karatu", "Dinner and an early night"], ["Breakfast", "Lunch", "Dinner"], "Lodge in the Karatu highlands"),
  segment("t8d", "safari", "Ngorongoro Crater Full Day", "The world in a bowl", "Karatu", "Ngorongoro Crater and back",
    "You descend before the crowds into one of the natural wonders of the world: a caldera some 600 m deep and 20 km across, home to lion, black rhino, hippo, buffalo and huge herds of zebra and wildebeest, all in a single natural amphitheatre. Your guide knows where the rhinos like to rest and where the lions tend to hunt. A picnic lunch beside a hippo pool is a highlight, and by evening you will have seen the crater at its finest.",
    ["06:30 Depart for the crater rim", "07:30 Descend and begin your game drive", "12:00 Picnic lunch at the hippo pool", "14:00 Final game drive and ascent", "17:00 Return to Karatu, dinner"], ["Breakfast", "Lunch", "Dinner"], "Lodge in the Karatu highlands"),
  segment("t8e", "transfer", "Karatu to Arusha", "The road home", "Karatu", "Arusha (and your onward flight)",
    "A relaxed breakfast, a last look at the highlands and a drive to Arusha with a stop for souvenirs and a farewell lunch. Your guide drops you at your hotel or the airport, ready for the journey home.",
    ["Breakfast and a relaxed departure", "Optional visit to a local craft market", "Lunch in Arusha", "Drop-off at your hotel or airport"], ["Breakfast", "Lunch"], "Journey home or an extra night in Arusha"),
  segment("sra", "safari", "Fly to the Serengeti", "Wings over the plains", "Arusha", "Central Serengeti (Seronera)",
    "A short scheduled flight carries you from Arusha over the Rift Valley and out across the endless Serengeti plains, an hour of aerial views that is an experience in itself. Your guide meets you on the airstrip and your first game drive starts immediately, because Seronera is big-cat country. Lion, leopard and cheetah are all regular sightings, and the evening light on the acacias is something you will remember for years.",
    ["Morning flight from Arusha to Seronera", "Meet your guide and begin a game drive", "Picnic lunch on the plains", "Afternoon game drive", "Dinner and the sounds of the night"], ["Lunch", "Dinner"], "Lodge or camp in the Central Serengeti"),
  segment("srb", "safari", "A Full Day in the Serengeti", "Following the cats", "Central Serengeti", "Central Serengeti",
    "A full day on the plains, from sunrise to the last light. You leave early, when the predators are still active, and follow the river valleys where leopards sleep in sausage trees and lion prides rest on the kopjes. Between drives you rest at camp, then head out once more as the heat fades. Depending on the season, the great herds may be near or far.",
    ["06:00 Sunrise game drive", "10:00 Breakfast in the bush", "12:30 Lunch and rest at camp", "15:30 Afternoon game drive", "19:00 Dinner"], ["Breakfast", "Lunch", "Dinner"], "Lodge or camp in the Central Serengeti"),
  segment("src", "transfer", "Serengeti to Arusha", "A last drive and the flight home", "Central Serengeti", "Arusha (and your onward flight)",
    "One last sunrise game drive, a hearty breakfast and then your flight back to Arusha, with a final look at the plains from the air. Your driver meets you on arrival and takes you to your hotel or the airport.",
    ["Early game drive", "Breakfast at camp", "Flight from Seronera to Arusha", "Transfer to your hotel or airport"], ["Breakfast"], "Journey home or an extra night in Arusha"),
  segment("zfly", "beach", "Fly to Zanzibar and Stone Town", "Mountain to island", "Moshi", "Stone Town, Zanzibar",
    "After the mountain, the Indian Ocean. A short transfer takes you to Kilimanjaro Airport and a scheduled flight carries you to Zanzibar in under an hour, with a view of the coast and the turquoise reefs. You check in to your Stone Town hotel and spend the golden hour wandering the lanes of this UNESCO World Heritage city: carved doors, coral-stone houses, the harbour and the sunset on the waterfront.",
    ["Transfer to Kilimanjaro Airport", "Scheduled flight to Zanzibar", "Transfer to Stone Town and hotel check-in", "Sunset walk through the old town"], ["Breakfast"], "Hotel in Stone Town",
    "A characterful Stone Town hotel with breakfast.", "A boutique hotel in a restored historic house with a rooftop terrace."),
  segment("zst", "beach", "Stone Town and a Spice Farm", "History, markets and spices", "Stone Town", "Stone Town",
    "A guided morning through Stone Town's old lanes takes you from the Old Fort to the markets and the former slave market, where the story of the Swahili coast is told with honesty. In the afternoon you visit a spice farm to smell and taste cloves, vanilla, cinnamon and nutmeg fresh from the tree. The evening is for seafood on the harbour front.",
    ["09:00 Guided Stone Town walking tour", "13:00 Lunch of Swahili street food", "15:00 Spice farm visit with tasting", "Evening free at the waterfront"], ["Breakfast"], "Hotel in Stone Town"),
  segment("zstq", "beach", "Stone Town and the Road to the Coast", "From lanes to lagoon", "Stone Town", "Nungwi, northern Zanzibar",
    "After a slow breakfast and one last stroll through the old town, you drive north to Nungwi, where the sand is white and the sea is warm. Check in, kick off your boots and walk straight to the water. The afternoon belongs entirely to the beach, and the sunset over the ocean is an unmissable ritual.",
    ["Breakfast and a guided morning walk through the old town", "Transfer to the north coast (about 1 hour)", "Afternoon on the beach", "Sunset on the sand"], ["Breakfast"], "Beach hotel in Nungwi or Kendwa"),
  segment("zpr", "beach", "Prison Island and the Coast", "Giant tortoises and blue water", "Stone Town", "Nungwi, northern Zanzibar",
    "A short boat ride takes you to Prison Island, home to giant Aldabra tortoises and clear snorkelling water, before you drive north to Nungwi. By mid-afternoon you are on the sand, with nothing to do but swim and watch the dhows sail past at sunset.",
    ["Morning boat to Prison Island", "Tortoises and snorkelling", "Transfer to the north coast", "Sunset on the beach"], ["Breakfast"], "Beach hotel in Nungwi or Kendwa"),
  segment("zmn", "beach", "Mnemba Atoll Snorkelling", "Reefs and dolphins", "Nungwi", "Nungwi",
    "A traditional dhow takes you out to the protected waters around Mnemba Atoll, among the best snorkelling in East Africa. Tropical fish, turtles and, in season, dolphins share the reef, and a beach barbecue lunch rounds off the day. Back at your hotel, your legs, which recently carried you to 5,895 m, can finally rest completely.",
    ["08:30 Boat departure from Nungwi", "Snorkelling at the reef", "Seafood lunch on the beach", "Afternoon at leisure"], ["Breakfast", "Lunch"], "Beach hotel in Nungwi or Kendwa"),
  segment("zfree", "beach", "A Free Beach Day", "Do nothing, beautifully", "Nungwi", "Nungwi",
    "Nothing is planned, and that is exactly the point. Swim, nap, read, take a massage or stroll the shoreline at low tide. Your hotel can arrange a sunset dhow cruise or a sunrise walk if you feel restless, but you really don't have to do anything at all.",
    ["Beach, pool and spa at your own pace", "Optional sunset dhow cruise", "Optional massage (own cost unless stated)"], ["Breakfast"], "Beach hotel in Nungwi or Kendwa"),
  segment("zsun", "beach", "Beach Day and a Sunset Dhow", "Golden hour on the water", "Nungwi", "Nungwi",
    "A lazy morning on the sand is followed, in the late afternoon, by a sunset dhow cruise, with the sails catching the last of the light and the water turning gold. Back on shore, dinner is fresh seafood with your feet in the sand.",
    ["Morning at leisure", "16:30 Sunset dhow cruise", "Dinner by the sea"], ["Breakfast"], "Beach hotel in Nungwi or Kendwa"),
  segment("zcook", "beach", "Swahili Cooking Class", "Learn the flavours of the coast", "Nungwi", "Nungwi",
    "Spend a morning with a local cook, learning how coconut, spices and fresh fish become a Swahili feast, then eat everything you have made. The rest of the day is yours to spend on the sand.",
    ["Morning market visit and cooking class", "Lunch from your own cooking", "Afternoon at leisure"], ["Breakfast", "Lunch"], "Beach hotel in Nungwi or Kendwa"),
  segment("zjoz", "beach", "Jozani Forest and the East Coast", "Red colobus and white sand", "Stone Town", "Paje, east coast Zanzibar",
    "Drive east through Jozani Forest, the only home of the rare red colobus monkey, on a gentle guided walk beneath mahogany trees and mangrove boardwalks. Then it's on to the sweeping, powder-white beaches of the east coast, where the tide goes out for hundreds of metres. Check in, swim, and enjoy the sunset from a beach bar.",
    ["Breakfast and drive to Jozani Forest", "Guided walk to see the red colobus", "Lunch and transfer to the east coast", "Afternoon on the beach"], ["Breakfast"], "Beach hotel in Paje or Jambiani"),
  segment("zsnk", "beach", "Dhow and Snorkelling Day", "Reef, sandbank and sail", "Paje", "Paje",
    "A full-day excursion by traditional dhow takes you to a reef for snorkelling and a seafood lunch, with a stop on a sandbank. The water is warm and clear, the sails are white, and by evening you are back on the beach, happily tired.",
    ["Boat trip and snorkelling", "Seafood lunch on the water", "Sandbank stop", "Return in the late afternoon"], ["Breakfast", "Lunch"], "Beach hotel in Paje or Jambiani"),
  segment("zout", "transfer", "Departure from Zanzibar", "Until the next time", "Your hotel", "Zanzibar Airport (ZNZ)",
    "A final swim, a slow breakfast and then your private transfer to the airport for your flight home, with sand still in your shoes and the mountain, the islands and the people already part of your story. Kwaheri, and come back soon.",
    ["Breakfast and a last swim", "Private transfer to Zanzibar Airport", "Departure flight (not included)"], ["Breakfast"], "Journey home"),
];

const climbStep: ComboPlanStep = { type: "climb" };
const seg = (id: string): ComboPlanStep => ({ type: "seg", id });

export const COMBOS: ComboPackage[] = [
  {
    slug: "machame-and-tarangire-manyara", kind: "safari", name: "Machame Climb and Tarangire and Manyara Safari",
    tagline: "Summit Africa's highest peak, then meet its elephants.",
    hook: "Seven days on the Whiskey Route, a day to recover, then a gentle three-day safari among baobabs, elephants and the Rift Valley.",
    bestFor: "First-time climbers who want a wildlife reward without long days in the vehicle.",
    whoFor: "Active travellers with about two weeks, a moderate budget and a wish for the best value combination.",
    climbSlug: "machame-7-day", addOn: "Tarangire and Lake Manyara safari (3 days)", totalDays: 12,
    highlights: ["Machame 7-day climb on the most popular scenic route", "A recovery night in Arusha before the safari", "Elephants and baobabs in Tarangire", "Tree-climbing lions country at Lake Manyara", "One quote, one team, one point of contact"],
    plan: [seg("arrive"), climbStep, seg("recovery"), seg("t4a"), seg("t4b"), seg("t4c")],
    pricing: { midRange: { peak: { 1: 5340, 2: 4040, 4: 3780, 6: 3580 }, green: { 1: 4800, 2: 3640, 4: 3400, 6: 3200 } }, luxury: { peak: { 1: 9220, 2: 6640, 4: 5990, 6: 5770 }, green: { 1: 8140, 2: 5870, 4: 5260, 6: 5050 } } },
    fromUsd: 3200, recommended: true,
  },
  {
    slug: "lemosho-and-ngorongoro-circuit", kind: "safari", name: "Lemosho Climb and Ngorongoro Safari Circuit",
    tagline: "The long, quiet climb, then the world's greatest crater.",
    hook: "Eight days on the Lemosho route, the best acclimatisation profile of the popular routes, followed by a five-day circuit of Tarangire, Lake Manyara and the Ngorongoro Crater.",
    bestFor: "Climbers who want the highest summit chance and a full northern-circuit safari.",
    whoFor: "Travellers with about three weeks who want a complete Tanzania adventure.",
    climbSlug: "lemosho-8-day", addOn: "Tarangire, Lake Manyara and Ngorongoro Crater safari (5 days)", totalDays: 15,
    highlights: ["Lemosho 8-day climb with generous acclimatisation", "A full day inside Ngorongoro Crater", "Two nights in Tarangire for deeper game viewing", "Lake Manyara and the Karatu highlands", "The most complete Tanzania itinerary we offer"],
    plan: [seg("arrive"), climbStep, seg("recovery"), seg("t8a"), seg("t8b"), seg("t8c"), seg("t8d"), seg("t8e")],
    pricing: { midRange: { peak: { 1: 7540, 2: 5540, 4: 5060, 6: 4760 }, green: { 1: 6740, 2: 4940, 4: 4480, 6: 4180 } }, luxury: { peak: { 1: 12680, 2: 8970, 4: 8040, 6: 7730 }, green: { 1: 10950, 2: 7760, 4: 6880, 6: 6580 } } },
    fromUsd: 4180,
  },
  {
    slug: "rongai-and-serengeti", kind: "safari", name: "Rongai Climb and Serengeti Fly-In Safari",
    tagline: "Climb from the quiet north, then fly to the endless plains.",
    hook: "Seven days on the Rongai route, the driest approach, then a recovery day and a short flight to the Central Serengeti for big-cat country.",
    bestFor: "Travellers who want the Serengeti without long drives after the climb.",
    whoFor: "Climbers with about two weeks and a bigger budget who prize time on the plains.",
    climbSlug: "rongai-7-day", addOn: "Serengeti fly-in safari (3 days)", totalDays: 12,
    highlights: ["Rongai 7-day climb from the quiet northern side", "Scheduled flights to and from the Serengeti", "Two full days of big-cat game viewing at Seronera", "No long, tiring drives after the summit", "One quote for the whole trip"],
    plan: [seg("arrive"), climbStep, seg("recovery"), seg("sra"), seg("srb"), seg("src")],
    pricing: { midRange: { peak: { 1: 6320, 2: 4960, 4: 4700, 6: 4500 }, green: { 1: 5700, 2: 4480, 4: 4240, 6: 4040 } }, luxury: { peak: { 1: 10770, 2: 7950, 4: 7310, 6: 7090 }, green: { 1: 9330, 2: 6940, 4: 6330, 6: 6120 } } },
    fromUsd: 4040,
  },
  {
    slug: "marangu-and-zanzibar-escape", kind: "zanzibar", name: "Marangu Climb and Zanzibar Escape",
    tagline: "Huts on the mountain, a hammock by the sea.",
    hook: "Six days on the Marangu route, then a flight to Zanzibar for a night in Stone Town and three nights on the north-coast beaches with a day of reef snorkelling.",
    bestFor: "Climbers who want a shorter trip with a real beach finish.",
    whoFor: "Active couples and friends with about 12 days and a moderate budget.",
    climbSlug: "marangu-6-day", addOn: "Zanzibar escape (4 nights: Stone Town and Nungwi)", totalDays: 12,
    highlights: ["Marangu 6-day climb with hut accommodation", "A night in Stone Town and a guided old-town walk", "Three nights on the north-coast beaches", "A snorkelling day at Mnemba Atoll", "Flight from Kilimanjaro to Zanzibar included"],
    plan: [seg("arrive"), climbStep, seg("zfly"), seg("zstq"), seg("zmn"), seg("zfree"), seg("zout")],
    pricing: { midRange: { peak: { 1: 4480, 2: 3460, 4: 3390, 6: 3260 }, green: { 1: 3980, 2: 3110, 4: 3040, 6: 2920 } }, luxury: { peak: { 1: 8910, 2: 6200, 4: 5770, 6: 5620 }, green: { 1: 7670, 2: 5400, 4: 5000, 6: 4860 } } },
    fromUsd: 2920,
  },
  {
    slug: "machame-and-zanzibar-east-coast", kind: "zanzibar", name: "Machame Climb and Zanzibar East Coast",
    tagline: "Summit, spices and sandbars.",
    hook: "Seven days on the Machame route, then two nights in Stone Town and three on the wide east-coast beaches, with a spice farm, Jozani Forest and a dhow snorkelling day.",
    bestFor: "Climbers who like culture and nature as well as the beach.",
    whoFor: "Curious travellers with about two weeks who want more than a hammock.",
    climbSlug: "machame-7-day", addOn: "Zanzibar east coast (5 nights: Stone Town and Paje)", totalDays: 14,
    highlights: ["Machame 7-day climb", "Two nights in Stone Town with a spice farm visit", "Jozani Forest and its red colobus monkeys", "Three nights on the east coast beaches", "A full dhow and snorkelling day"],
    plan: [seg("arrive"), climbStep, seg("zfly"), seg("zst"), seg("zjoz"), seg("zsnk"), seg("zfree"), seg("zout")],
    pricing: { midRange: { peak: { 1: 5260, 2: 4060, 4: 3980, 6: 3830 }, green: { 1: 4680, 2: 3650, 4: 3580, 6: 3440 } }, luxury: { peak: { 1: 10490, 2: 7310, 4: 6820, 6: 6660 }, green: { 1: 9040, 2: 6380, 4: 5930, 6: 5780 } } },
    fromUsd: 3440, recommended: true,
  },
  {
    slug: "lemosho-and-zanzibar-grand-escape", kind: "zanzibar", name: "Lemosho Climb and Zanzibar Grand Escape",
    tagline: "The long road up, the longest rest by the sea.",
    hook: "Eight days on the Lemosho route and eight days in Zanzibar: two nights in Stone Town and five on the north coast, with Prison Island, Mnemba snorkelling, a sunset dhow and a Swahili cooking class.",
    bestFor: "Honeymooners, anniversaries and anyone who wants a proper rest.",
    whoFor: "Couples and friends with about 2.5 weeks and a generous budget; a natural fit for the luxury tier.",
    climbSlug: "lemosho-8-day", addOn: "Zanzibar grand escape (7 nights: Stone Town and Nungwi)", totalDays: 17,
    highlights: ["Lemosho 8-day climb with excellent acclimatisation", "Two nights in Stone Town and a spice farm", "Prison Island and its giant tortoises", "Mnemba Atoll snorkelling and a sunset dhow cruise", "A Swahili cooking class and five beach nights"],
    plan: [seg("arrive"), climbStep, seg("zfly"), seg("zst"), seg("zpr"), seg("zmn"), seg("zsun"), seg("zcook"), seg("zfree"), seg("zout")],
    pricing: { midRange: { peak: { 1: 6310, 2: 4830, 4: 4760, 6: 4600 }, green: { 1: 5550, 2: 4320, 4: 4250, 6: 4090 } }, luxury: { peak: { 1: 13050, 2: 9030, 4: 8480, 6: 8300 }, green: { 1: 11070, 2: 7770, 4: 7270, 6: 7110 } } },
    fromUsd: 4090,
  },
];

export function comboBySlug(slug: string) {
  return COMBOS.find((combo) => combo.slug === slug);
}

export function combosByKind(kind: ComboPackage["kind"]) {
  return COMBOS.filter((combo) => combo.kind === kind);
}

export function comboPrice(slug: string, tier: TierKey, season: SeasonKey, groupSize: GroupSize) {
  const combo = comboBySlug(slug);
  if (!combo) throw new Error(`Unknown Kilimanjaro combo: ${slug}`);
  return combo.pricing[tier][season][groupSize];
}

export type ComboDay = (DaySegment & { day: number }) | {
  day: number;
  title: string;
  label: string;
  from: string;
  to: string;
  sleep: string;
  story: string;
  activities: string[];
  meals: string[];
  midNote: string;
  luxNote: string;
  kind: ComboSegment["kind"];
  sleepM?: number;
  highM?: number;
  hours?: string;
  distanceKm?: number;
};

export function comboDays(slug: string): ComboDay[] {
  const combo = comboBySlug(slug);
  if (!combo) throw new Error(`Unknown Kilimanjaro combo: ${slug}`);
  const climbPackage = PACKAGES.find((pkg) => pkg.slug === combo.climbSlug);
  if (!climbPackage) throw new Error(`Unknown Kilimanjaro climb package: ${combo.climbSlug}`);
  const days: ComboDay[] = [];

  for (const step of combo.plan) {
    if (step.type === "climb") {
      days.push(...resolveDays(climbPackage).map((day) => ({
        ...day,
        sleep: `Camp near ${day.to} at about ${day.sleepM.toLocaleString("en-US")} m`,
      })));
      continue;
    }
    const item = COMBO_SEGMENTS.find((entry) => entry.id === step.id);
    if (!item) throw new Error(`Unknown Kilimanjaro combo segment: ${step.id}`);
    days.push({
      day: 0,
      title: item.title,
      label: item.label,
      from: item.from,
      to: item.to,
      sleep: item.sleep,
      story: item.story,
      activities: item.activities,
      meals: item.meals,
      midNote: item.midNote ?? item.sleep,
      luxNote: item.luxNote ?? item.midNote ?? item.sleep,
      kind: item.kind,
    });
  }

  if (days.length !== combo.totalDays) throw new Error(`Combo ${slug} day count does not match its itinerary.`);
  return days.map((day, index) => ({ ...day, day: index + 1 }));
}

export function comboAddOnUsd(slug: string, tier: TierKey, season: SeasonKey, groupSize: GroupSize) {
  const combo = comboBySlug(slug);
  if (!combo) throw new Error(`Unknown Kilimanjaro combo: ${slug}`);
  const climbPackage = PACKAGES.find((pkg) => pkg.slug === combo.climbSlug);
  if (!climbPackage) throw new Error(`Unknown Kilimanjaro climb package: ${combo.climbSlug}`);
  return comboPrice(slug, tier, season, groupSize) - getPrice(climbPackage, tier, season, groupSize);
}

// TODO(CONFIRM): combo season follows the climb start date; supplier peak and low rates can differ in January to March and late December.
