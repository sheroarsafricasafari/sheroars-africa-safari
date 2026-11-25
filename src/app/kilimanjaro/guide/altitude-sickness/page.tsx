import AltitudeArticle from "@/components/kilimanjaro/guide/AltitudeArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Altitude Sickness on Kilimanjaro: Symptoms, Prevention and When to Descend",
  description: "Plain-language guide to acute mountain sickness, HAPE and HACE on Kilimanjaro: what causes them, how to lower your risk and when to descend.",
  path: "/kilimanjaro/guide/altitude-sickness",
});

export default function Page() {
  return <AltitudeArticle />;
}
