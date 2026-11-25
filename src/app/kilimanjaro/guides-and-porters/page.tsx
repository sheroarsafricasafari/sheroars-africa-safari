import type { Metadata } from "next";
import CrewPage from "@/components/kilimanjaro/crew/CrewPage";

export const metadata: Metadata = {
  title: "Kilimanjaro Guides and Porters | She Roars Africa Safari",
  description: "Meet Kilimanjaro crew roles, learn about porter standards, estimate team size and use a transparent tipping calculator.",
};

export default function Page() {
  return <CrewPage />;
}
