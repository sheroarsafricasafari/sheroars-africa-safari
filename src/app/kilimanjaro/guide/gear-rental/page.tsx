import GearRentalArticle from "@/components/kilimanjaro/guide/GearRentalArticle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kilimanjaro Gear Rental: What to Rent, What to Buy, Typical Prices",
  description: "What you can rent for Kilimanjaro, indicative rental prices, rent-versus-buy advice and the items you should never rent. Build a rental list and send it to us.",
  path: "/kilimanjaro/guide/gear-rental",
});

export default function Page() {
  return <GearRentalArticle />;
}
