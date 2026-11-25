import type { Metadata } from "next";
import GuideHub from "@/components/kilimanjaro/guide/GuideHub";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kilimanjaro Climbing Guide: Plan Your Climb",
  description: "Explore practical Kilimanjaro guides to seasons, costs, training, altitude, packing, gear rental and summit night.",
  path: "/kilimanjaro/guide",
  keywords: ["Kilimanjaro climbing guide", "Kilimanjaro planning", "Kilimanjaro preparation", "Kilimanjaro travel guide"],
});

export default function Page() {
  return <GuideHub />;
}
