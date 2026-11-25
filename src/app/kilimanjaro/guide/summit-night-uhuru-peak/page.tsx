import SummitNightArticle from "@/components/kilimanjaro/guide/SummitNightArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kilimanjaro Summit Night: Hour by Hour to Uhuru Peak",
  description: "What really happens on Kilimanjaro summit night: wake-up, the climb in the dark, Stella Point, Uhuru Peak at sunrise and the descent, with what to wear, eat and expect.",
  path: "/kilimanjaro/guide/summit-night-uhuru-peak",
});

export default function Page() {
  return <SummitNightArticle />;
}
