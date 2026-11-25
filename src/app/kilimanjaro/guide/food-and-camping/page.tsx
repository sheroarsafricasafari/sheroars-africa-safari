import FoodArticle from "@/components/kilimanjaro/guide/FoodArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Food and Camping on Kilimanjaro: Meals, Water, Tents and Toilets",
  description: "What you eat on Kilimanjaro, how water is made safe, where you sleep, how camp is set up and how toilets work, with a sample menu and snack calculator.",
  path: "/kilimanjaro/guide/food-and-camping",
  image: "/images/kilimanjaro/routes/machame/camp-midrange.webp",
});

export default function Page() {
  return <FoodArticle />;
}
