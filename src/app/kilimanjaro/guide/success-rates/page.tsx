import SuccessRatesArticle from "@/components/kilimanjaro/guide/SuccessRatesArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kilimanjaro Success Rates: What the Numbers Really Mean",
  description: "Understand unverified operator-reported summit rates by route and itinerary length, why figures are hard to compare and what questions to ask.",
  path: "/kilimanjaro/guide/success-rates",
  image: "/images/kilimanjaro/zones-summit.jpg",
});

export default function Page() {
  return <SuccessRatesArticle />;
}
