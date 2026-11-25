import type { Metadata } from "next";
import FaqPage from "./FaqPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kilimanjaro FAQ: Routes, Costs, Training and Altitude",
  description: "Search practical answers to Kilimanjaro questions about routes, costs, preparation, altitude, gear and life on the mountain.",
  path: "/kilimanjaro/faq",
  keywords: ["Kilimanjaro FAQ", "Kilimanjaro questions", "climbing Kilimanjaro advice", "Kilimanjaro route questions"],
});

export default function Page() {
  return <FaqPage />;
}
