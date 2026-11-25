import type { Metadata } from "next";
import CostArticle from "@/components/kilimanjaro/guide/CostArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cost of Climbing Kilimanjaro: Prices, Fees and Tips",
  description: "Compare listed Kilimanjaro package prices, understand park fees and inclusions, and estimate a whole-group crew-tip range.",
  path: "/kilimanjaro/guide/cost-of-climbing-kilimanjaro",
  keywords: ["Kilimanjaro cost", "Kilimanjaro climb price", "Kilimanjaro park fees", "Kilimanjaro tipping guide"],
});

export default function Page() {
  return <CostArticle />;
}
