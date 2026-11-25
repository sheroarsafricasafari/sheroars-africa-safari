import TrainingArticle from "@/components/kilimanjaro/guide/TrainingArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "How to Train for Kilimanjaro: 12-Week Plan, Sessions and Tips",
  description: "A practical 12-week Kilimanjaro training plan: long hikes, cardio, strength, pack weight, boots and taper, plus a plan builder for your timeline.",
  path: "/kilimanjaro/guide/training-and-fitness",
});

export default function Page() {
  return <TrainingArticle />;
}
