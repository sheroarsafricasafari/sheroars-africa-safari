import type { Metadata } from "next";
import HowHardArticle from "@/components/kilimanjaro/guide/HowHardArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "How Hard Is Kilimanjaro? Difficulty, Altitude and Training",
  description: "Understand Kilimanjaro's walking days, altitude, summit night, route difficulty and a practical training approach.",
  path: "/kilimanjaro/guide/how-hard-is-kilimanjaro",
  keywords: ["how hard is Kilimanjaro", "Kilimanjaro difficulty", "Kilimanjaro training", "Kilimanjaro altitude"],
});

export default function Page() {
  return <HowHardArticle />;
}
