import ComboPageTemplate, { type ComboPageCopy } from "@/components/kilimanjaro/combo/ComboPageTemplate";
import { buildMetadata } from "@/lib/seo";

const copy: ComboPageCopy = {
  path: "/kilimanjaro/climb-and-safari",
  title: "Kilimanjaro Climb and Safari Packages",
  description: "Combine a private Kilimanjaro climb with a Tanzania safari. Compare three day-by-day itineraries, seasons, tiers and prices.",
  heading: "Climb Kilimanjaro. Then go on safari.",
  subtitle: "Three thoughtfully paired journeys take you from the summit to Tanzania's northern parks. Compare the day-by-day plan, accommodation tier and prices, then ask for one written quote.",
  image: { src: "/images/kilimanjaro/combine-safari.webp", alt: "Safari vehicle looking across the open Tanzanian plains" },
  whyCombine: [
    { title: "One journey, one team", text: "We coordinate your climb and safari in one itinerary, with a single team to contact and one written quote." },
    { title: "Recover before the game drive", text: "Each itinerary includes time to rest after the mountain before continuing to the parks." },
    { title: "Choose your safari pace", text: "Compare a shorter Tarangire and Lake Manyara trip with longer options that include the Serengeti or Ngorongoro Crater." },
  ],
  addOnIncluded: [
    "The selected Kilimanjaro climb package, park fees, mountain crew, meals and accommodation as listed in its itinerary.",
    "Airport transfers and the safari or Zanzibar extension services stated in the chosen combo itinerary.",
    "Safari park fees, private 4x4 vehicle and English-speaking guide on the safari portion.",
    "Lodging, meals and listed activities for the selected service tier.",
    "One combined itinerary and written quote for the whole trip.",
  ],
  addOnExcluded: [
    "International flights, Tanzania visa and travel or medical insurance.",
    "Crew and guide tips, drinks, laundry, personal expenses and optional activities unless stated.",
    "Zanzibar flight or other domestic flights unless listed in your written quote.",
    "Extra hotel nights, additional meals and services not named in your confirmed itinerary.",
  ],
  faqItems: [
    { question: "How do I recover after the climb before the safari?", answer: "Every itinerary includes a recovery night after the climb before the safari starts. Let us know if you would like to add another rest day." },
    { question: "Can I add a gentle rest-day experience instead of a second safari day?", answer: "Yes. Materuni, Lake Duluti and a Maasai boma visit can be discussed as recovery-day options, subject to your energy and the route. The walking sections should suit how you feel after the climb." },
    { question: "Can I climb first and go on safari afterwards?", answer: "Yes. These combinations are planned with the climb first, followed by recovery and then the safari." },
    { question: "Which safari combination is right for me?", answer: "The three options differ in route, trip length and the parks included. Compare the itinerary cards, then tell us your available days, preferred tier and wildlife priorities." },
    { question: "Can I include the Serengeti?", answer: "The longer safari combination includes a Serengeti stay. Flights and exact routing are confirmed in the written quote." },
    { question: "Can you store my extra luggage while I climb?", answer: "Ask us about storing luggage at your hotel while you are on the mountain. We will confirm arrangements for your specific itinerary." },
    { question: "Can I add more days or change the route?", answer: "Yes. Contact us with your preferred dates, climb route and parks, and we will confirm what can be arranged and provide a revised written quote." },
    { question: "What is the difference between Mid-range and Luxury?", answer: "The tiers differ in accommodation and selected services. The day-by-day view notes package-specific details; your written quote confirms the actual lodging and inclusions." },
    { question: "When is peak or green season?", answer: "Climb season is based on the climb start date. Safari supplier rates can follow a different calendar, especially around January to March and late December. We confirm the applicable rates in your written quote." },
    { question: "Do I need a visa, vaccines or travel insurance?", answer: "Check current entry and health advice with official sources and your travel-health professional. Travel and medical insurance that covers high-altitude trekking and evacuation is essential.", href: "/travel-guide/visas-and-entry", linkLabel: "Read our Tanzania visa and entry guide" },
    { question: "What if I want a different trip length?", answer: "We can discuss a tailored itinerary. Ask us about route options and availability before making travel arrangements." },
  ],
};

export const metadata = buildMetadata({
  title: copy.title,
  description: copy.description,
  path: copy.path,
  image: copy.image.src,
});

export default function Page() {
  return <ComboPageTemplate kind="safari" copy={copy} />;
}
