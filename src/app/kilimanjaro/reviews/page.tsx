import type { Metadata } from "next";
import ReviewsPage from "@/components/kilimanjaro/reviews/ReviewsPage";

export const metadata: Metadata = {
  title: "Kilimanjaro Climber Reviews | She Roars Africa Safari",
  description: "Read real Kilimanjaro climber reviews and share your own experience with She Roars Africa Safari.",
};

export default function Page() {
  return <ReviewsPage />;
}
