import PackingArticle from "@/components/kilimanjaro/guide/PackingArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kilimanjaro Packing List: Complete Checklist (With What to Rent)",
  description: "The full Kilimanjaro packing list with an interactive checklist: clothing layers, sleeping bag, boots, daypack, health items, what we provide and what you can hire.",
  path: "/kilimanjaro/guide/packing-list",
});

export default function Page() {
  return <PackingArticle />;
}
