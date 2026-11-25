import type { DaySegment, GroupSize, SeasonKey, TierKey } from "@/data/kilimanjaro-packages";

// TODO(CONFIRM): Mount Meru park fees (conservation, huts, rescue, ranger) are modelled; replace with current TANAPA figures. Prices below include a 15% margin and are modelled USD.

export const MERU_FACTS = {
  summit: "Socialist Peak",
  heightM: 4562,
  nationalRank: "Tanzania's second-highest mountain, and one of Africa's highest",
  park: "Arusha National Park",
  near: "near Arusha, about 70 km from Kilimanjaro",
  route: "Momella",
  gate: "Momella Gate",
  gateAltitudeM: 1500,
  huts: [
    { name: "Miriakamba Hut", altitudeM: 2514 },
    { name: "Saddle Hut", altitudeM: 3570 },
  ],
  bestSeason: "Mostly dry June to February; December to February usually has the clearest skies and best Kilimanjaro views.",
  rains: "Long rains March to May; short rains in November.",
  wildlife: ["buffalo", "giraffe", "warthog", "leopard (rarely seen)", "Harvey's red duiker", "bushbuck", "Kilimanjaro colobus", "blue monkeys"],
  birdsRecorded: 400,
  threeDayNote: "A 3-day version exists but makes summit day very long, with a sunrise summit and a descent of more than 3,000 m.",
} as const;

export type MeruDay = Omit<DaySegment, "distanceKm"> & {
  sleep: string;
  kind: "meru";
};

const day = (
  id: string,
  title: string,
  label: string,
  from: string,
  to: string,
  sleepM: number,
  highM: number,
  hours: string,
  story: string,
  activities: string[],
  meals: ("Breakfast" | "Lunch" | "Dinner")[],
  sleep: string,
  midNote: string,
  luxNote: string,
): MeruDay => ({
  id, title, label, from, to, sleepM, highM, hours,
  story, activities, meals, sleep, midNote, luxNote, kind: "meru",
});

export const MERU_DAYS: Record<string, MeruDay> = {
  w0: day("w0", "Arusha National Park Wildlife Day", "Warm-up in the wild", "Arusha hotel", "Arusha National Park and back", 1400, 1700, "Full day",
    "Before the mountain, meet the park it grows from. Arusha National Park is small but wonderfully varied: forest where black-and-white colobus monkeys leap overhead, open plains with giraffe and buffalo, and the Momella lakes, where flamingos feed in season. Your guide drives and walks you through the best of it, with Mount Meru filling the horizon and, on a clear day, Kilimanjaro floating in the distance. It is a gentle day that stretches your legs and puts the climb in context.",
    ["08:00 Depart your hotel for Arusha National Park", "Game drive through forest and plains", "Picnic lunch near the Momella lakes", "Optional guided walk with a ranger", "Late afternoon return, kit check and briefing"],
    ["Breakfast", "Lunch"], "Hotel in Arusha", "A comfortable hotel, picnic lunch and a shared vehicle.", "A boutique hotel, a private vehicle and a lunch with a view."),
  a1: day("a1", "Momella Gate to Miriakamba Hut", "Forest and buffalo", "Momella Gate (about 1,500 m)", "Miriakamba Hut", 2514, 2514, "4 to 6 h",
    "You collect your armed park ranger at Momella Gate, a rule on Meru that exists because the mountain is wild: buffalo, giraffe, warthog and, occasionally, elephant share the lower trail. The path winds through grassland and then thick montane forest, over streams and past giant fig trees, with colobus and blue monkeys watching from above. The first day is a gentle climb of about a thousand metres to Miriakamba Hut, where tea and a hot meal are waiting and the crater walls rise above you.",
    ["07:30 Transfer from Arusha to Momella Gate and register", "09:30 Meet your ranger and set off", "Walk through grassland and forest with a packed lunch on the trail", "15:00 Arrive at Miriakamba Hut, tea and rest", "18:30 Dinner and a briefing on tomorrow"],
    ["Lunch", "Dinner"], "Miriakamba Hut (bunk rooms)", "Bunk rooms in the mountain hut, hot meals served in the hut dining room.", "A private room where available, a hot-water basin and a three-course dinner from your private chef."),
  a2: day("a2", "Miriakamba Hut to Saddle Hut", "Above the forest", "Miriakamba Hut", "Saddle Hut", 3570, 3570, "3 to 5 h",
    "A shorter, steeper day takes you out of the forest and into open heath, where the views widen with every step. You climb to Saddle Hut at about 3,570 m, tucked beneath the summit ridge, with time to rest and acclimatise. If you feel strong, an optional afternoon walk to Little Meru, at about 3,800 m, gives sweeping views over the crater and plains. Then it is an early dinner and an early night, because tonight you wake long before dawn.",
    ["08:00 Breakfast and depart", "Climb steadily through heather and open moorland", "12:30 Arrive at Saddle Hut, lunch and rest", "Optional afternoon walk to Little Meru (about 3,800 m)", "17:30 Early dinner and a summit briefing", "19:00 Sleep"],
    ["Breakfast", "Lunch", "Dinner"], "Saddle Hut (bunk rooms)", "Hot meals, hot drinks and a health check by your guide.", "A private room where available, a heated dining corner and a private chef."),
  a3: day("a3", "Summit Night: Saddle Hut to Socialist Peak", "Crater rim at dawn", "Saddle Hut", "Miriakamba Hut", 2514, 4562, "10 to 12 h",
    "At about 2 am you set off by headtorch, climbing steeply to Rhino Point at around 3,850 m, then along the narrow crater rim: the drop to the Ash Cone on one side, the night sky on the other. The ridge is exposed and sometimes requires hands as well as feet, but with your guide and ranger beside you it is a thrilling, not frightening, walk. Around dawn you reach Socialist Peak at 4,562 m. As the sun rises, Kilimanjaro appears floating above the clouds, a sight that makes every cold step worthwhile. Then you descend to Saddle Hut for breakfast and continue down to Miriakamba Hut.",
    ["02:00 Wake-up, tea and biscuits", "02:30 Depart by headtorch", "Rhino Point (about 3,850 m) and the crater rim", "06:00 Socialist Peak (4,562 m) at sunrise", "Descend to Saddle Hut for breakfast", "Continue to Miriakamba Hut, late lunch and rest", "Dinner and celebration"],
    ["Breakfast", "Lunch", "Dinner"], "Miriakamba Hut (bunk rooms)", "Your guide and ranger stay close, with snacks, hot drinks and health checks.", "A guide walks one-to-one with you, emergency oxygen is carried close by and a celebration dinner is served at the hut."),
  a4: day("a4", "Miriakamba Hut to Momella Gate", "Celebration and descent", "Miriakamba Hut", "Momella Gate and your Arusha hotel", 1500, 2514, "2 to 3 h",
    "A relaxed final morning. You walk down through the forest in warm light, spotting monkeys and listening for the birds you were too tired to notice yesterday. At Momella Gate you sign out, receive your summit certificate and thank your crew. A transfer returns you to your hotel in Arusha, ready for a hot shower and a celebratory dinner.",
    ["07:30 Breakfast and descent", "Forest walk with wildlife spotting", "10:30 Momella Gate and certificates", "Transfer to your hotel in Arusha"],
    ["Breakfast", "Lunch"], "Hotel in Arusha", "A comfortable hotel with hot shower.", "A boutique hotel and a celebration dinner."),
  a3x: day("a3x", "Summit Day: Saddle Hut to Socialist Peak and Down to the Gate", "One long push", "Saddle Hut", "Momella Gate and your Arusha hotel", 1500, 4562, "12 to 14 h",
    "This is the compressed version of the summit push, and it is a very long day. You leave Saddle Hut at about 2 am, climb along the crater rim to Socialist Peak at sunrise, then descend all the way to Momella Gate, more than 3,000 m of descent, before driving to your hotel. It suits strong, fit walkers who are short of time, but for most people we recommend the four-day plan.",
    ["02:00 Wake-up and depart", "Rhino Point and the crater rim", "06:00 Socialist Peak at sunrise", "Descend to Saddle Hut for breakfast", "Continue down to Momella Gate", "Transfer to your Arusha hotel"],
    ["Breakfast", "Lunch"], "Hotel in Arusha", "Hot meals and a guide and ranger close at hand.", "A guide walks one-to-one with you and a celebration dinner follows in Arusha."),
};

export type MeruPackage = {
  slug: string;
  days: 3 | 4 | 5;
  name: string;
  tagline: string;
  hook: string;
  bestFor: string;
  pace: string;
  dayIds: string[];
  recommended: boolean;
  highlights: string[];
  accommodation: "Huts";
  pricing: Record<TierKey, Record<SeasonKey, Record<GroupSize, number>>>;
  fromUsd: number;
};

export const MERU_PACKAGES: MeruPackage[] = [
  { slug: "meru-3-day", days: 3, name: "Mount Meru 3-Day Express", tagline: "A fast, fit-walker climb.", hook: "Climb to Saddle Hut by day two and summit on day three, for strong walkers with limited time.", bestFor: "Fit walkers short of time.", pace: "Fast", dayIds: ["a1", "a2", "a3x"], recommended: false, highlights: ["Armed ranger and guide throughout", "Summit at sunrise with Kilimanjaro views", "Hut accommodation, no tents to carry"], accommodation: "Huts", pricing: { midRange: { peak: { 1: 1580, 2: 1140, 4: 1010, 6: 990 }, green: { 1: 1450, 2: 1050, 4: 930, 6: 910 } }, luxury: { peak: { 1: 2780, 2: 1950, 4: 1720, 6: 1650 }, green: { 1: 2560, 2: 1790, 4: 1590, 6: 1520 } } }, fromUsd: 910 },
  { slug: "meru-4-day", days: 4, name: "Mount Meru 4-Day Classic", tagline: "The standard, balanced Meru climb.", hook: "The classic four days on the Momella route: forest, heath and a dramatic crater-rim summit, with a gentler final descent.", bestFor: "Most climbers, and anyone training for Kilimanjaro.", pace: "Steady", dayIds: ["a1", "a2", "a3", "a4"], recommended: true, highlights: ["Rest at Miriakamba after the summit", "Crater-rim summit at Socialist Peak, 4,562 m", "Wildlife on the trail", "Ideal acclimatisation before Kilimanjaro"], accommodation: "Huts", pricing: { midRange: { peak: { 1: 1950, 2: 1420, 4: 1260, 6: 1240 }, green: { 1: 1790, 2: 1310, 4: 1160, 6: 1140 } }, luxury: { peak: { 1: 3280, 2: 2320, 4: 2040, 6: 1950 }, green: { 1: 3020, 2: 2140, 4: 1880, 6: 1790 } } }, fromUsd: 1140 },
  { slug: "meru-5-day", days: 5, name: "Mount Meru 5-Day Wildlife and Summit", tagline: "Safari warm-up, then the summit.", hook: "Begin with a full day in Arusha National Park, then climb the classic four-day route.", bestFor: "Travellers who want wildlife as well as a summit.", pace: "Steady", dayIds: ["w0", "a1", "a2", "a3", "a4"], recommended: false, highlights: ["A game-viewing day in Arusha National Park", "The classic four-day climb", "Time to settle in before the altitude", "The best way to see Meru from below and above"], accommodation: "Huts", pricing: { midRange: { peak: { 1: 2290, 2: 1670, 4: 1450, 6: 1420 }, green: { 1: 2100, 2: 1530, 4: 1340, 6: 1300 } }, luxury: { peak: { 1: 3780, 2: 2680, 4: 2320, 6: 2200 }, green: { 1: 3480, 2: 2460, 4: 2130, 6: 2030 } } }, fromUsd: 1300 },
];

export function meruPackage(slug: string) {
  return MERU_PACKAGES.find((item) => item.slug === slug);
}

export function meruPrice(slug: string, tier: TierKey, season: SeasonKey, size: GroupSize) {
  const pkg = meruPackage(slug);
  if (!pkg) throw new Error(`Unknown Mount Meru package: ${slug}`);
  return pkg.pricing[tier][season][size];
}

export function meruDays(slug: string) {
  const pkg = meruPackage(slug);
  if (!pkg) throw new Error(`Unknown Mount Meru package: ${slug}`);
  return pkg.dayIds.map((id, index) => {
    const item = MERU_DAYS[id];
    if (!item) throw new Error(`Unknown Mount Meru itinerary day: ${id}`);
    return { ...item, day: index + 1 };
  });
}

export function meruProfile(slug: string) {
  return meruDays(slug).map(({ day: dayNumber, title, sleepM, highM }) => ({
    day: dayNumber,
    label: title,
    sleepM,
    highM,
  }));
}
