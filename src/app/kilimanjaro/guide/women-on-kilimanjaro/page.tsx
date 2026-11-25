import WomenArticle from "@/components/kilimanjaro/guide/WomenArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Women on Kilimanjaro: Periods, Toilets, Safety and Packing",
  description: "Practical planning for women climbing Kilimanjaro, including periods, privacy, safety, packing, life stages and conversations to have with a doctor.",
  path: "/kilimanjaro/guide/women-on-kilimanjaro",
  image: "/images/kilimanjaro/routes/machame/story.jpg",
});

export default function Page() {
  return <WomenArticle />;
}
