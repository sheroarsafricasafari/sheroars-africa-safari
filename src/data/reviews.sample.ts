import type { Review } from "./reviews";

export const SAMPLE_REVIEWS_ONLY_FOR_LOCAL_LAYOUT_TESTING: Review[] = [
  {
    id: "fake-sample-one",
    name: "Test Reviewer One",
    trip: "kilimanjaro",
    route: "machame",
    month: "2026-01",
    rating: 5,
    title: "Sample text for layout testing only",
    body: "Sample text for layout testing only",
    source: "direct",
    verified: false,
    consent: true,
  },
  {
    id: "fake-sample-two",
    name: "Test Reviewer Two",
    trip: "meru",
    month: "2026-02",
    rating: 4,
    title: "Sample text for layout testing only",
    body: "Sample text for layout testing only",
    source: "email",
    verified: false,
    consent: true,
  },
];
