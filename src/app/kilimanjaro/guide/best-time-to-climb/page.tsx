import type { Metadata } from "next";
import BestTimeArticle from "@/components/kilimanjaro/guide/BestTimeArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Best Time to Climb Kilimanjaro: Month-by-Month Guide",
  description: "Compare Kilimanjaro's drier windows, rainy months, crowds, listed prices and 2027 full-moon departures.",
  path: "/kilimanjaro/guide/best-time-to-climb",
  keywords: ["best time to climb Kilimanjaro", "Kilimanjaro weather by month", "Kilimanjaro rainy season", "Kilimanjaro full moon dates"],
});

export default function Page() {
  return <BestTimeArticle />;
}
