import type { Metadata } from "next";
import ZanzibarHub from "@/components/zanzibar/ZanzibarHub";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Zanzibar Holidays: Beaches, Stone Town and Spice Island",
  description: "Plan a Zanzibar holiday with Stone Town, north and east coast beaches, land packages, and easy combinations with a Tanzania safari or Kilimanjaro climb.",
  path: "/zanzibar",
  image: "/images/home/zanzibar.jpg",
  absoluteTitle: true,
});

export default function Page() {
  return <ZanzibarHub />;
}
