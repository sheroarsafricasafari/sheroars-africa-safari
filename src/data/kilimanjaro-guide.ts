import { COMMON_FAQS } from "@/data/kilimanjaro-route-copy";
import { VISITOR_INSURANCE_COPY } from "@/data/zanzibar";

export type GuideFaqCategory =
  | "Planning"
  | "Routes"
  | "Cost"
  | "Training"
  | "Health and altitude"
  | "Gear"
  | "On the mountain"
  | "Logistics"
  | "Experience";

export type GuideFaq = {
  question: string;
  answer: string;
  category: GuideFaqCategory;
  href?: string;
};

export const GUIDE_FAQS: GuideFaq[] = [
  { category: "Planning", question: "How many days should I plan for Kilimanjaro?", answer: "Seven or eight days gives many climbers more time to adapt than a short itinerary. The right length depends on the route, your experience and the time you can allow. Compare the day-by-day profiles before choosing.", href: "/kilimanjaro/guide/how-hard-is-kilimanjaro" },
  { category: "Planning", question: "When is the best time to climb Kilimanjaro?", answer: "January to mid-March and June to October are generally the drier climbing windows. Rain is more likely during the long rains in April and May and the shorter rains around November. Weather can vary, so bring layers and waterproofs.", href: "/kilimanjaro/guide/best-time-to-climb" },
  { category: "Planning", question: "Can a first-time trekker climb Kilimanjaro?", answer: "Many first-time high-altitude trekkers consider Kilimanjaro, but it is a demanding multi-day trek. Build a walking base, choose enough days and discuss relevant health concerns with a qualified medical professional before booking.", href: "/kilimanjaro/guide/how-hard-is-kilimanjaro" },
  { category: "Planning", question: "Do I need technical climbing experience?", answer: "The standard trekking routes do not require ropes or technical climbing skills. You still need to walk for several hours on consecutive days, manage cold and follow your guide's instructions on steep or loose sections." },
  { category: "Planning", question: "How far ahead should I book?", answer: "It depends on your preferred dates, route and group size. Ask for current availability and written terms before making travel arrangements. Popular dry-season dates can have fewer options." },
  { category: "Planning", question: "Can I climb Kilimanjaro alone?", answer: "Kilimanjaro National Park requires climbers to be accompanied by a registered guide. You can ask about a private climb if you do not want to join a scheduled group." },
  { category: "Planning", question: "What airport should I fly to?", answer: "Kilimanjaro International Airport is the closest international airport for Moshi and Arusha. Check the transfer arrangements and arrival-night details in your written itinerary." },
  { category: "Planning", question: "Can I combine the climb with a safari?", answer: "Yes. A safari can be planned before or after your climb, depending on your dates and recovery needs. Ask for the climb and safari to be itemized in one written proposal.", href: "/kilimanjaro/climb-and-safari" },

  { category: "Routes", question: "Which Kilimanjaro route is best for a first climb?", answer: "There is no single best route for everyone. Lemosho on eight days offers a gradual profile and varied scenery; Machame is a popular camping route; Marangu uses huts. Compare time, terrain, accommodation and acclimatisation.", href: "/kilimanjaro/routes" },
  { category: "Routes", question: "What is the easiest route on Kilimanjaro?", answer: "No route makes the altitude easy. Marangu has a gentler gradient and hut accommodation, while longer itineraries on several routes allow more time to adapt. The best fit depends on your priorities and health." },
  { category: "Routes", question: "Is Lemosho better than Machame?", answer: "Both routes reach the same summit. Lemosho generally takes longer and starts on the western side; Machame is a more direct, popular camping route. Compare the itinerary and number of days rather than relying on one label." },
  { category: "Routes", question: "Is Marangu the only route with huts?", answer: "Marangu is the route with hut accommodation throughout. Rongai itineraries may use a hut on the final night when descending by the Marangu trail. Confirm lodging for your exact package." },
  { category: "Routes", question: "How long is the Northern Circuit?", answer: "The Northern Circuit is offered in itineraries of different lengths. The nine-day option is a common route plan, while some packages add or remove a day. Check the selected itinerary rather than the route name alone." },
  { category: "Routes", question: "Is the Barranco Wall dangerous?", answer: "The Barranco Wall is a steep hands-and-feet scramble on the Machame and Lemosho routes. It is not a technical climbing wall, but take your time, follow your guide and use care in wet or crowded conditions." },
  { category: "Routes", question: "Can I change routes after booking?", answer: "A route change may affect permits, logistics, dates and price. Ask the operator to confirm in writing whether a change is possible and what it would cost." },
  { category: "Routes", question: "Do all routes reach Uhuru Peak?", answer: "The standard routes aim for Uhuru Peak at 5,895 metres, subject to conditions, health and guide decisions. Some itineraries approach the crater rim by different points." },

  { category: "Cost", question: "How much does it cost to climb Kilimanjaro?", answer: "Price depends on route, days, season, group size, accommodation and included services. Use the estimator to compare listed package prices, then request a written quote showing what is and is not included.", href: "/kilimanjaro/guide/cost-of-climbing-kilimanjaro" },
  { category: "Cost", question: "Why are Kilimanjaro climbs expensive?", answer: "A climb includes park fees and permits, a mountain crew, food, transport, accommodation and safety logistics. Ask for an itemized written quote and compare the actual itinerary and services rather than price alone." },
  { category: "Cost", question: "Are park fees included in the package price?", answer: `Yes. Our climb package prices include park and crew fees; your written quote confirms the current amount for your exact itinerary. Visa fees, mandatory visitor insurance where applicable, personal travel insurance and tips are separate. ${VISITOR_INSURANCE_COPY}`, href: "/kilimanjaro/guide/permits-park-fees-and-visas" },
  { category: "Cost", question: "How much should I budget for tips?", answer: "Common guidance is per crew member, per day, for the whole group to share. For a seven-day climb, a typical total is about $250 to $350 per climber, depending on crew size. Tips are not compulsory.", href: "/kilimanjaro/guide/tipping-guide" },
  { category: "Cost", question: "Are flights and visas included?", answer: "International flights and Tanzania visas are usually arranged separately. Check the inclusions and exclusions in your written quote, and use the visa guide to check entry paperwork and current fee guidance.", href: "/kilimanjaro/guide/permits-park-fees-and-visas" },
  { category: "Planning", question: "What is the success rate for Kilimanjaro?", answer: "There is no audited public figure. Operators quote ranges that rise with itinerary length, but reports are unverified and use different definitions of success. Ask who was counted, over what period and whether reaching the crater rim or Uhuru Peak is counted.", href: "/kilimanjaro/guide/success-rates" },
  { category: "Cost", question: "What is a single supplement?", answer: "A single supplement is an additional charge for a private room or tent where the itinerary otherwise uses shared accommodation. Ask which nights it covers and whether it applies to your selected route." },
  { category: "Cost", question: "Can I rent climbing gear in Moshi?", answer: "Some equipment can be rented locally, subject to availability and fit. Confirm current items, sizes, condition and prices before relying on rentals; bring any personal essentials you cannot safely substitute.", href: "/kilimanjaro/guide/gear-rental" },
  { category: "Cost", question: "Does a longer climb cost more?", answer: "A longer itinerary often costs more because it uses additional park days, meals and crew logistics. Compare the price per person and the acclimatisation profile together, not as separate decisions.", href: "/kilimanjaro/guide/cost-of-climbing-kilimanjaro" },

  { category: "Training", question: "How fit do I need to be?", answer: "You should be comfortable walking for several hours on varied terrain on consecutive days, with a daypack. Build up gradually with regular hikes and aerobic activity, and practice with the footwear and layers you plan to use." },
  { category: "Training", question: "How long should I train before climbing?", answer: "Start early enough to build your walking and aerobic base gradually. Your starting point matters more than a fixed number of weeks. Increase distance and elevation in manageable steps and allow recovery." },
  { category: "Training", question: "Can you make me a Kilimanjaro training plan?", answer: "A general framework can help organize walking, aerobic exercise, hill practice and recovery. It is not a personal prescription; adapt it to your current activity and seek professional advice if you have health concerns.", href: "/kilimanjaro/guide/training-and-fitness" },
  { category: "Training", question: "What strength exercises should I do for Kilimanjaro?", answer: "Many climbers include basic leg, hip and core strength alongside walking and aerobic activity. Start at a manageable level, use sound technique and allow recovery; a qualified trainer can tailor exercises to you.", href: "/kilimanjaro/guide/training-and-fitness" },
  { category: "Training", question: "Should I train at altitude?", answer: "Training at altitude is not available or necessary for everyone, and fitness does not prevent altitude illness. If you have access to higher terrain, increase exposure cautiously and seek medical guidance for personal concerns." },
  { category: "Training", question: "Do I need to run to prepare?", answer: "Running is optional. Walking hills, stair training, cycling and other aerobic exercise can help build endurance. Choose activities you can do consistently and increase effort gradually." },
  { category: "Training", question: "What should my longest training hike be?", answer: "Include progressively longer hikes that let you practice pacing, layering, hydration and carrying a daypack. The exact distance depends on your current fitness and terrain; avoid sudden jumps in training load." },
  { category: "Training", question: "Can I climb if I am not an athlete?", answer: "You do not need to be an athlete, but you should prepare for long days of walking and a demanding summit night. A steady training plan and a longer itinerary can help you arrive better prepared." },
  { category: "Training", question: "What does pole pole mean?", answer: "Pole pole means slowly in Swahili. A steady pace helps you conserve energy on long uphill days. Follow your guide's pace and speak up if you feel unwell." },
  { category: "Training", question: "Should I break in my boots before the climb?", answer: "Yes. Wear your chosen boots or shoes on training walks before travel so you can check fit, socks and hot spots. Do not start a multi-day trek in unfamiliar footwear." },

  { category: "Health and altitude", question: "What is altitude sickness?", answer: "Altitude illness can occur when the body does not adjust well to lower oxygen levels at elevation. Symptoms can become serious. Learn the warning signs and follow the guide team's health checks and descent instructions.", href: "/kilimanjaro/guide/altitude-sickness" },
  { category: "Health and altitude", question: "What are the warning signs of altitude illness?", answer: "Report headache, nausea, dizziness, unusual exhaustion, poor coordination, confusion or breathlessness at rest promptly. This list cannot diagnose a condition; tell your guide and follow their safety instructions.", href: "/kilimanjaro/guide/altitude-sickness" },
  { category: "Health and altitude", question: "Can I use a pulse oximeter to decide whether to climb higher?", answer: "A pulse oximeter reading is only one part of an assessment and should not be used by itself to decide whether it is safe to continue. Report symptoms and follow your guide team's assessment.", href: "/kilimanjaro/guide/altitude-sickness" },
  { category: "Health and altitude", question: "Can I prevent altitude sickness?", answer: "No method guarantees prevention. A gradual itinerary, a slow pace and honest symptom reporting are important parts of risk management, but illness can still occur. Discuss medication and personal risk with a qualified clinician." },
  { category: "Health and altitude", question: "What symptoms should I report?", answer: "Tell your guide promptly about headache, nausea, dizziness, unusual fatigue, poor coordination, breathlessness at rest or any worsening symptom. Do not hide symptoms to continue toward the summit." },
  { category: "Health and altitude", question: "What happens if I feel unwell?", answer: "Tell your guide immediately. The guide team should assess you and decide whether rest, descent or other support is needed. The summit is optional; health and safety come first." },
  { category: "Health and altitude", question: "Does being fit protect me from altitude illness?", answer: "No. Fitness can help with the physical effort, but it does not guarantee that you will acclimatise well or avoid altitude illness." },
  { category: "Health and altitude", question: "Do I need travel insurance?", answer: `Arrange travel and medical insurance that explicitly covers trekking to the altitude of your itinerary and emergency evacuation. Read the policy exclusions and confirm coverage directly with the insurer. ${VISITOR_INSURANCE_COPY}` },
  { category: "Health and altitude", question: "Can I bring prescription medicine?", answer: "Bring enough of your prescribed medicine for the trip and keep it in its original packaging. Ask your clinician and insurer about medication, altitude and travel needs before departure." },
  { category: "Health and altitude", question: "Is Kilimanjaro safe for older climbers?", answer: "Age alone does not determine whether a climb is appropriate. Health, preparation, itinerary and medical advice matter. Discuss your plans with a clinician who understands your health history and the demands of high altitude." },

  { category: "Gear", question: "What should I pack for Kilimanjaro?", answer: "Plan for changing temperatures, wind, rain and cold summit conditions. Common essentials include layered clothing, waterproof protection, broken-in footwear, a warm sleeping system and a daypack. Use a route-specific checklist and confirm rental options.", href: "/kilimanjaro/guide/packing-list" },
  { category: "Gear", question: "Can I rent everything I need for Kilimanjaro?", answer: "Some equipment may be available locally, but sizes, fit, condition and stock vary. Bring essential personal items and confirm each rental in writing before travel.", href: "/kilimanjaro/guide/gear-rental" },
  { category: "Gear", question: "Should I rent boots for Kilimanjaro?", answer: "No. Use your own well-fitted, broken-in footwear. Boots are personal equipment and should not be rented as a substitute for footwear you have tested.", href: "/kilimanjaro/guide/gear-rental" },
  { category: "Gear", question: "Do I need a down jacket?", answer: "A warm insulated layer is commonly used for cold camps and summit night. Check the expected conditions and your personal layering system, and make sure the jacket fits over your other layers." },
  { category: "Gear", question: "How much luggage can porters carry?", answer: "Porter-load limits and what counts toward them should be confirmed with your operator. Keep your daypack with essentials and follow the specific weight instructions supplied for your climb.", href: "/kilimanjaro/guides-and-porters" },
  { category: "Gear", question: "Can I use a phone on the mountain?", answer: "Coverage and battery life vary along the route. Bring a power bank if you need one, keep devices warm and do not rely on mobile service for safety or navigation." },
  { category: "Gear", question: "Are trekking poles useful?", answer: "Many trekkers find poles useful on long ascents and descents, especially when tired. Practice using them before the climb and pack them so they can be stored safely when not needed." },
  { category: "Gear", question: "What sleeping bag temperature rating do I need?", answer: "Use a sleeping bag suited to cold nights at high camps and check the rating standard, fit and condition. Your operator can confirm what is supplied or available to rent for your package." },
  { category: "Gear", question: "Should I bring a water filter?", answer: "Ask your operator how drinking water is treated and what bottle or hydration system to bring. Do not assume untreated mountain water is safe to drink." },
  { category: "Gear", question: "What should go in my daypack?", answer: "Keep water, weather layers, sun protection, personal medication and items you may need during the day's walk in your daypack. Follow the packing list and guidance from your operator." },

  { category: "On the mountain", question: "What is summit night like?", answer: "The summit attempt usually starts before midnight and involves a long, cold ascent by headlamp followed by a descent. Exact timing varies by route and conditions. Follow your guide's pace and turn-around decisions.", href: "/kilimanjaro/guide/summit-night-uhuru-peak" },
  { category: "On the mountain", question: "How long does summit night take?", answer: "The summit ascent and descent can take many hours, with timing varying by route, weather, pace, rest and health. Ask your operator for the exact route schedule and recovery plan.", href: "/kilimanjaro/guide/summit-night-uhuru-peak" },
  { category: "On the mountain", question: "What happens if I cannot continue toward the summit?", answer: "Tell your guide immediately and follow the agreed safety plan. A summit is not guaranteed or required, and the guide team may arrange rest or descent based on your condition and the circumstances.", href: "/kilimanjaro/guide/summit-night-uhuru-peak" },
  { category: "On the mountain", question: "How cold is the summit?", answer: "Conditions can be below freezing and exposed to wind, especially during the night ascent. Temperature and wind vary, so prepare with layers and check your gear before leaving high camp." },
  { category: "On the mountain", question: "What food is served on the climb?", answer: "Guided climbs typically include three hot meals a day and afternoon tea. Tell the operator about dietary requirements when you book, and bring snacks you know you enjoy.", href: "/kilimanjaro/guide/food-and-camping" },
  { category: "On the mountain", question: "Can I shower while climbing?", answer: "There are no conventional showers on the climb. You can wash with warm water in a bowl and use wet wipes. Ask your operator what washing facilities and private toilet arrangements your package includes.", href: "/kilimanjaro/guide/food-and-camping" },
  { category: "Experience", question: "What are the toilets like on Kilimanjaro?", answer: "Facilities are basic. Most camps have park toilets, and our climbs use a portable toilet tent; a private one is part of selected luxury climbs. Confirm the arrangement for your package.", href: "/kilimanjaro/guide/food-and-camping" },
  { category: "Experience", question: "Can women climb Kilimanjaro on their period?", answer: "Yes. Bring your usual products and a few extras, and plan for waste and hand hygiene. Tell your guide if you would like support with privacy or camp arrangements.", href: "/kilimanjaro/guide/women-on-kilimanjaro" },
  { category: "Experience", question: "What should women know before climbing Kilimanjaro?", answer: "Planning for periods, toilet privacy, gear fit and health questions can make the climb more comfortable. Discuss personal medical questions with your doctor well before travel.", href: "/kilimanjaro/guide/women-on-kilimanjaro" },
  { category: "On the mountain", question: "What if I do not reach the summit?", answer: "Not reaching the summit is not a failure. The guide may turn back for health, weather or safety reasons, and you should do the same if advised. Ask about the operator's support and return arrangements before the climb." },
  { category: "On the mountain", question: "Can I turn around and rejoin the group?", answer: "That depends on the route, your condition and the available guide support. Tell your guide how you feel and follow the team's plan; do not descend alone or assume you can rejoin without coordination." },
  { category: "On the mountain", question: "How do I thank the mountain crew?", answer: "A clear, respectful thank-you and a transparent tip distribution are common ways to show appreciation. Ask the operator how tips are shared and whether there is a crew briefing or ceremony.", href: "/kilimanjaro/guide/tipping-guide" },
  { category: "On the mountain", question: "Is the climb welcoming to women travelling solo?", answer: "Women travel and climb in many different ways. Ask about the group format, rooming, guide arrangements and communication plan that would help you feel comfortable. She Roars is women-led and welcoming to everyone." },
];

function normalizeQuestion(question: string) {
  return question.toLocaleLowerCase("en").replace(/\s+/g, " ").trim();
}

export const ALL_GUIDE_FAQS: GuideFaq[] = (() => {
  const merged: GuideFaq[] = [];
  const seen = new Set<string>();
  const candidates: GuideFaq[] = [
    ...GUIDE_FAQS,
    ...COMMON_FAQS.map((item) => ({ ...item, category: "Planning" as const })),
  ];

  for (const item of candidates) {
    const key = normalizeQuestion(item.question);
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
  }

  return merged;
})();

const FEATURED_QUESTIONS = [
  "How many days should I plan for Kilimanjaro?",
  "When is the best time to climb Kilimanjaro?",
  "Which Kilimanjaro route is best for a first climb?",
  "How much does it cost to climb Kilimanjaro?",
  "How fit do I need to be?",
  "What is altitude sickness?",
  "What should I pack for Kilimanjaro?",
  "What are the warning signs of altitude illness?",
  "What is summit night like?",
  "Is the climb welcoming to women travelling solo?",
];

export const FEATURED_GUIDE_FAQS = FEATURED_QUESTIONS.map((question) => {
  const item = ALL_GUIDE_FAQS.find((faq) => faq.question === question);
  if (!item) throw new Error(`Missing featured Kilimanjaro question: ${question}`);
  return item;
});

export type GuideArticleCategory = "planning" | "fitness" | "safety" | "gear" | "experience" | "logistics" | "cost";

export const GUIDE_CATEGORY_LABELS: Record<GuideArticleCategory, string> = {
  planning: "Planning",
  fitness: "Fitness",
  safety: "Safety",
  gear: "Gear",
  experience: "Experience",
  logistics: "Logistics",
  cost: "Cost",
};

export const GUIDE_UPDATED = "2026-11-25";

export const GUIDE_ARTICLES = [
  {
    href: "/kilimanjaro/guide/best-time-to-climb",
    title: "Best time to climb Kilimanjaro",
    category: "planning",
    description: "Compare the drier windows, rainy months, crowd levels and 2027 full-moon departures.",
    short: "Compare the drier windows, rainy months, crowd levels and 2027 full-moon departures.",
    image: "/images/kilimanjaro/hero-sky.jpg",
    readTime: "8 min read",
    readMinutes: 8,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/cost-of-climbing-kilimanjaro",
    title: "Cost of climbing Kilimanjaro",
    category: "planning",
    description: "Explore current package prices, what to check in a quote, park fees and a practical crew-tip estimate.",
    short: "Explore current package prices, what to check in a quote, park fees and a practical crew-tip estimate.",
    image: "/images/kilimanjaro/routes/machame/camp-midrange.webp",
    readTime: "10 min read",
    readMinutes: 10,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/how-hard-is-kilimanjaro",
    title: "How hard is Kilimanjaro?",
    category: "fitness",
    description: "Understand the long walking days, altitude, summit night and how to prepare at your own pace.",
    short: "Understand the long walking days, altitude, summit night and how to prepare at your own pace.",
    image: "/images/kilimanjaro/zones-summit.jpg",
    readTime: "9 min read",
    readMinutes: 9,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/training-and-fitness",
    title: "How to Train for Kilimanjaro: A 12-Week Plan",
    category: "fitness",
    description: "A week-by-week plan, the sessions that matter and what fitness can and cannot do.",
    short: "A week-by-week plan, the sessions that matter and what fitness can and cannot do.",
    image: "/images/kilimanjaro/routes/machame/story.jpg",
    readTime: "13 min read",
    readMinutes: 13,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/altitude-sickness",
    title: "Altitude Sickness on Kilimanjaro: Symptoms, Prevention and What to Do",
    category: "safety",
    description: "What altitude does to your body, how to lower your risk and when to descend.",
    short: "What altitude does to your body, how to lower your risk and when to descend.",
    image: "/images/kilimanjaro/zones-summit.jpg",
    readTime: "12 min read",
    readMinutes: 12,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/packing-list",
    title: "Kilimanjaro Packing List: Every Item, and What to Rent",
    category: "gear",
    description: "An interactive checklist for what to bring, what we provide and what you can hire.",
    short: "An interactive checklist for what to bring, what we provide and what you can hire.",
    image: "/images/kilimanjaro/routes/machame/camp-midrange.webp",
    readTime: "10 min read",
    readMinutes: 10,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/gear-rental",
    title: "Kilimanjaro Gear Rental: What to Rent, What to Buy",
    category: "gear",
    description: "Indicative prices, how renting works and the items you should never rent.",
    short: "Indicative prices, how renting works and the items you should never rent.",
    image: "/images/kilimanjaro/routes/machame/camp-luxury.webp",
    readTime: "7 min read",
    readMinutes: 7,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/summit-night-uhuru-peak",
    title: "Kilimanjaro Summit Night: Hour by Hour to Uhuru Peak",
    category: "experience",
    description: "What happens from midnight to sunrise, what to wear and how to keep going.",
    short: "What happens from midnight to sunrise, what to wear and how to keep going.",
    image: "/images/kilimanjaro/zones-summit.jpg",
    readTime: "11 min read",
    readMinutes: 11,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/food-and-camping",
    title: "Food and Camping on Kilimanjaro: Meals, Water, Tents and Toilets",
    category: "logistics",
    description: "What you eat on Kilimanjaro, how water is made safe, where you sleep, how camp is set up and how toilets work, with a sample menu and a snack calculator.",
    short: "What you eat, where you sleep and how camp works every day.",
    image: "/images/kilimanjaro/routes/machame/camp-midrange.webp",
    readTime: "11 min read",
    readMinutes: 11,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/permits-park-fees-and-visas",
    title: "Kilimanjaro Permits, Park Fees and Tanzania Visas Explained",
    category: "logistics",
    description: "How Kilimanjaro permits work, what the park charges per day, who pays, how to get a Tanzania visa, entry requirements and a printable documents checklist.",
    short: "What the park charges, who pays, and the paperwork you need to enter Tanzania.",
    image: "/images/kilimanjaro/routes/machame/hero-sky.jpg",
    readTime: "11 min read",
    readMinutes: 11,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/women-on-kilimanjaro",
    title: "Women on Kilimanjaro: Periods, Toilets, Safety and What to Pack",
    category: "experience",
    description: "A practical guide for women climbing Kilimanjaro: periods and contraception, toilets and privacy, safety and solo travel, what to pack and how to prepare.",
    short: "Practical, honest answers for women climbing Kilimanjaro, solo or with friends.",
    image: "/images/kilimanjaro/routes/machame/story.jpg",
    readTime: "11 min read",
    readMinutes: 11,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/tipping-guide",
    title: "Kilimanjaro Tipping Guide: How Much, Who Gets What and How to Give It",
    category: "cost",
    description: "A clear Kilimanjaro tipping guide: guideline amounts per crew member per day, a calculator, how the tipping ceremony works and how to keep it fair and transparent.",
    short: "Guideline amounts per role, a calculator and a fair, transparent process.",
    image: "/images/kilimanjaro/routes/machame/camp-luxury.webp",
    readTime: "9 min read",
    readMinutes: 9,
    published: true,
    updated: GUIDE_UPDATED,
  },
  {
    href: "/kilimanjaro/guide/success-rates",
    title: "Kilimanjaro Success Rates: What the Numbers Really Mean",
    category: "planning",
    description: "Why Kilimanjaro success rates are so hard to measure, the commonly quoted figures by route and days, what really raises your odds and how to judge an operator's claim.",
    short: "Why success rates are hard to measure, what raises your odds and how to judge a claim.",
    image: "/images/kilimanjaro/zones-summit.jpg",
    readTime: "10 min read",
    readMinutes: 10,
    published: true,
    updated: GUIDE_UPDATED,
  },
] as const;

export const SUCCESS_RATE_GUIDE = [
  { days: 5, pct: 30, label: "30% or less" },
  { days: 6, pct: 60, label: "50 to 70%" },
  { days: 7, pct: 83, label: "80 to 85%" },
  { days: 8, pct: 90, label: "90% or more" },
  { days: 9, pct: 93, label: "90 to 95%" },
] as const;
