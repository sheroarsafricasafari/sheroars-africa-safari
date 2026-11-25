import PermitsArticle from "@/components/kilimanjaro/guide/PermitsArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kilimanjaro Permits, Park Fees and Tanzania Visas Explained",
  description: "How Kilimanjaro permits work, what the park charges, who pays, how to get a Tanzania visa and a printable entry documents checklist.",
  path: "/kilimanjaro/guide/permits-park-fees-and-visas",
  image: "/images/kilimanjaro/routes/machame/hero-sky.jpg",
});

export default function Page() {
  return <PermitsArticle />;
}
