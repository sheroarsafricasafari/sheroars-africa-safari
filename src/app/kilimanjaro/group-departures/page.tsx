import GroupDeparturesPage from "@/components/kilimanjaro/group/GroupDeparturesPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kilimanjaro Group Departures 2027 | Full-Moon Climbs",
  description: "Compare fixed 2027 Kilimanjaro group-climb dates, routes, prices and itineraries. Small groups, clear policies and full-moon summit timing.",
  path: "/kilimanjaro/group-departures",
  image: "/images/kilimanjaro/cta-bg.jpg",
});

export default function Page() {
  return <GroupDeparturesPage />;
}
