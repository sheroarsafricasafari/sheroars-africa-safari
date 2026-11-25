import { Suspense } from "react";
import PageHero from "@/components/inner/PageHero";
import RelatedLinks from "@/components/inner/RelatedLinks";
import SectionHeading from "@/components/ui/SectionHeading";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import ReviewForm from "./ReviewForm";
import ExperienceStory from "./ExperienceStory";
import ReviewGrid from "./ReviewGrid";
import ReviewSummary from "./ReviewSummary";
import ReviewPlatformStrip from "./ReviewPlatformStrip";
import { REVIEWS } from "@/data/reviews";

const featuredReviews = [...REVIEWS]
  .filter((review) => review.featured)
  .sort((a, b) => b.month.localeCompare(a.month))
  .slice(0, 3);
const storyReviews = featuredReviews.length
  ? featuredReviews
  : [...REVIEWS].filter((review) => review.rating === 5).sort((a, b) => b.month.localeCompare(a.month)).slice(0, 3);

export default function ReviewsPage() {
  return (
    <main className="bg-cream">
      <PageHero
        eyebrow="REAL STORIES FROM REAL CLIMBERS"
        title="The mountain. The crew. The moment."
        subtitle="Every Kilimanjaro climb is different. These are the stories of people who walked the trail with us."
        image={{ src: "/images/kilimanjaro/hero-sky.jpg", alt: "The sun rising above a Kilimanjaro mountain ridge" }}
        breadcrumbs={[{ title: "Home", href: "/" }, { title: "Kilimanjaro", href: "/kilimanjaro" }, { title: "Climber reviews", href: "/kilimanjaro/reviews" }]}
        primaryCta={{ label: "Share your climb story", href: "#share" }}
        secondaryCta={{ label: "Explore the moments", href: "#experience-story" }}
      />
      <ExperienceStory />
      {storyReviews.length ? <Section id="featured-stories" background="sand"><Container><SectionHeading eyebrow="CLIMBER STORIES" title="Voices from the mountain" /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{storyReviews.map((review) => <div key={review.id} className="rounded-3xl border border-sand bg-white p-5 shadow-card"><p className="text-sm leading-7 text-muted">{review.body}</p><p className="mt-4 font-semibold text-earth">{review.name}{review.country ? ` · ${review.country}` : ""}</p></div>)}</div></Container></Section> : null}
      <Section id="published-reviews" background="cream">
        <Container>
          <SectionHeading eyebrow="PUBLISHED REVIEWS" title="Climber reviews" subtitle="Reviews are shared by clients and published with their permission. We do not edit the substance of a review." />
          {REVIEWS.length ? <div className="mb-8"><ReviewSummary reviews={REVIEWS} /></div> : null}
          <Suspense fallback={<div role="status" className="min-h-24 animate-pulse rounded-2xl bg-sand motion-reduce:animate-none">Loading reviews…</div>}><ReviewGrid reviews={REVIEWS} /></Suspense>
        </Container>
      </Section>
      <Section id="share" background="sand">
        <Container>
          <SectionHeading eyebrow="YOUR EXPERIENCE MATTERS" title="Share your climb story" subtitle="Tell future climbers what the mountain felt like for you. We will review your submission and only publish it with your consent." />
          <div className="mx-auto max-w-3xl"><ReviewForm /></div>
          <ReviewPlatformStrip className="mx-auto mt-8 max-w-3xl" />
        </Container>
      </Section>
      <RelatedLinks title="Keep planning" items={[
        { title: "Kilimanjaro routes", href: "/kilimanjaro/routes", description: "Compare six routes up Africa's highest mountain." },
        { title: "Guides and porters", href: "/kilimanjaro/guides-and-porters", description: "Meet the mountain crew and learn about porter standards." },
        { title: "Kilimanjaro safety", href: "/kilimanjaro/safety", description: "Learn about altitude, health checks and evacuation." },
        { title: "Mount Meru", href: "/kilimanjaro/mount-meru", description: "Explore a shorter climb and wildlife-rich trail." },
      ]} />
    </main>
  );
}
