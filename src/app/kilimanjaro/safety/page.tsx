import type { Metadata } from "next";
import SafetyPage from "@/components/kilimanjaro/safety/SafetyPage";

export const metadata: Metadata = {
  title: "Kilimanjaro Safety and Altitude Guide | She Roars Africa Safari",
  description: "Understand altitude illness, daily checks, emergency response and insurance planning for a Kilimanjaro climb.",
};

export default function Page() {
  return <SafetyPage />;
}
