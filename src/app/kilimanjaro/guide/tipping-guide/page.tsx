import TippingArticle from "@/components/kilimanjaro/guide/TippingArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kilimanjaro Tipping Guide: How Much, Who Gets What and How to Give It",
  description: "Common daily tip ranges by crew role, a calculator for your group and a practical guide to transparent, respectful crew tips.",
  path: "/kilimanjaro/guide/tipping-guide",
  image: "/images/kilimanjaro/routes/machame/camp-luxury.webp",
});

export default function Page() {
  return <TippingArticle />;
}
