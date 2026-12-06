import ComboPageTemplate, { type ComboPageCopy } from "@/components/kilimanjaro/combo/ComboPageTemplate";
import { buildMetadata } from "@/lib/seo";
import { VISITOR_INSURANCE_COPY } from "@/data/zanzibar";

const copy: ComboPageCopy = {
  path: "/kilimanjaro/climb-and-zanzibar",
  title: "Kilimanjaro Climb and Zanzibar Packages",
  description: "Combine a private Kilimanjaro climb with a Zanzibar island stay. Compare three day-by-day packages, seasons, tiers and prices.",
  heading: "Climb Kilimanjaro. Then unwind in Zanzibar.",
  subtitle: "Three combinations pair a private climb with Stone Town, Zanzibar's coast and time to rest. Compare the itinerary and price, then request one written quote.",
  image: { src: "/images/kilimanjaro/combine-zanzibar.jpg", alt: "Zanzibar shoreline after a Kilimanjaro climb" },
  whyCombine: [
    { title: "From summit to sea", text: "Trade mountain trails for warm Indian Ocean water after your climb, with the transition planned as one journey." },
    { title: "Rest at your own pace", text: "Choose a shorter island stay or a longer escape with time for the coast, culture and optional activities." },
    { title: "One coordinated itinerary", text: "We plan the climb, transfers, domestic flight and Zanzibar stay together and confirm the arrangements in writing." },
  ],
  addOnIncluded: [
    "The selected Kilimanjaro climb package, park fees, mountain crew, meals and accommodation as listed in its itinerary.",
    "Transfers to and from the airport and the Zanzibar accommodation stated in the selected package.",
    "Domestic flight and listed Zanzibar excursions only where included in the selected itinerary.",
    "Lodging, meals and listed activities for the selected service tier.",
    "One combined itinerary and written quote for the whole trip.",
  ],
  addOnExcluded: [
    `International flights, Tanzania visa, travel and medical insurance, and mandatory visitor insurance. ${VISITOR_INSURANCE_COPY}`,
    "Crew and guide tips, drinks, laundry, personal expenses and optional activities unless stated.",
    "Domestic flights or transfers not listed in your written quote.",
    "Extra hotel nights, additional meals and services not named in your confirmed itinerary.",
  ],
  faqItems: [
    { question: "How many days do I need for Zanzibar after climbing Kilimanjaro?", answer: "The three packages include different island stays. Compare the number of nights and activities in each itinerary, and tell us how much rest you want." },
    { question: "What is included on Zanzibar?", answer: "The included flights, transfers, hotels, meals and activities vary by package and tier. Use the itinerary details and inclusions panel, then rely on your written quote for confirmation." },
    { question: "Which Zanzibar area should I choose?", answer: "The packages use Stone Town and different beach areas. The east coast has a pronounced tidal range, while the north coast generally has more consistent swimming conditions. We can discuss the best fit for your travel dates and priorities." },
    { question: "When is the best time for Zanzibar?", answer: "The drier, higher-season periods are generally June to October and December to February. Long rains are generally March to May, with shorter rains around November. Weather varies, and quieter periods can mean lower rates; some hotels may close." },
    { question: "Is there time to recover after the climb?", answer: "Yes. The itineraries include a transition after the mountain before the island activities begin. Ask us about adding another rest night if you prefer a slower pace." },
    { question: "Can I add a short Arusha rest-day experience before Zanzibar?", answer: "Subject to time and energy, Materuni, Lake Duluti or a Maasai boma visit can be discussed as a gentle pre-flight day. Ask us to check transfers and your recovery needs." },
    { question: "Can I change the hotel or add more nights?", answer: "We can discuss other accommodation and an extended stay, subject to availability. Your revised written quote will confirm any price changes." },
    { question: "What is the difference between Mid-range and Luxury?", answer: "The tiers differ in accommodation and selected services. The day-by-day view notes package-specific details; your written quote confirms the actual lodging and inclusions." },
    { question: "Do I need a visa, vaccines or insurance?", answer: `Check current entry and health advice with official sources and your travel-health professional. Travel and medical insurance that covers high-altitude trekking and evacuation is essential. ${VISITOR_INSURANCE_COPY}`, href: "/kilimanjaro/guide/permits-park-fees-and-visas", linkLabel: "Read our Kilimanjaro permits and Tanzania visa guide" },
    { question: "Can I start with Zanzibar and climb afterwards?", answer: "These packages are designed with the climb first and Zanzibar afterwards. Contact us if you need a different order, and we will confirm whether it can be arranged." },
    { question: "Can you tailor the trip?", answer: "Yes. Send us your dates, preferred route, island area and comfort level so we can check availability and prepare a written quote." },
  ],
};

export const metadata = buildMetadata({
  title: copy.title,
  description: copy.description,
  path: copy.path,
  image: copy.image.src,
});

export default function Page() {
  return <ComboPageTemplate kind="zanzibar" copy={copy} />;
}
