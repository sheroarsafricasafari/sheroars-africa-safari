import type { Metadata } from "next";
import MeruPage from "@/components/kilimanjaro/meru/MeruPage";

export const metadata: Metadata = {
  title: "Mount Meru Climb Packages | She Roars Africa Safari",
  description: "Compare three-, four- and five-day Mount Meru climbs, route details, prices and practical planning information.",
};

export default function Page() {
  return <MeruPage />;
}
