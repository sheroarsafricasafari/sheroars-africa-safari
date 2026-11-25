import Link from "next/link";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import FaqAccordion from "@/components/inner/FaqAccordion";
import PageHero from "@/components/inner/PageHero";
import RelatedLinks from "@/components/inner/RelatedLinks";
import SmartImage from "@/components/ui/SmartImage";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { FEATURED_GUIDE_FAQS, GUIDE_ARTICLES, GUIDE_CATEGORY_LABELS } from "@/data/kilimanjaro-guide";

const readingPaths = [
  {
    title: "First-time climber",
    description: "Start with the effort involved, choose a season, understand costs and prepare your kit.",
    articles: [
      { title: "How hard is Kilimanjaro?", href: "/kilimanjaro/guide/how-hard-is-kilimanjaro" },
      { title: "Best time to climb", href: "/kilimanjaro/guide/best-time-to-climb" },
      { title: "Understand the cost", href: "/kilimanjaro/guide/cost-of-climbing-kilimanjaro" },
      { title: "Build your packing list", href: "/kilimanjaro/guide/packing-list" },
    ],
  },
  {
    title: "Fitness and altitude",
    description: "Plan training, learn the warning signs and set realistic expectations for summit night.",
    articles: [
      { title: "Follow a training plan", href: "/kilimanjaro/guide/training-and-fitness" },
      { title: "Understand altitude sickness", href: "/kilimanjaro/guide/altitude-sickness" },
      { title: "Prepare for summit night", href: "/kilimanjaro/guide/summit-night-uhuru-peak" },
    ],
  },
  {
    title: "Kit and logistics",
    description: "Check what to bring, what may be available to rent and how rental costs add up.",
    articles: [
      { title: "Use the packing checklist", href: "/kilimanjaro/guide/packing-list" },
      { title: "Compare gear rental", href: "/kilimanjaro/guide/gear-rental" },
      { title: "Review climb costs", href: "/kilimanjaro/guide/cost-of-climbing-kilimanjaro" },
    ],
  },
  {
    title: "Money and paperwork",
    description: "Understand the quote, the park fees and what to prepare for your crew.",
    articles: [
      { title: "Compare climb costs", href: "/kilimanjaro/guide/cost-of-climbing-kilimanjaro" },
      { title: "Permits, park fees and visas", href: "/kilimanjaro/guide/permits-park-fees-and-visas" },
      { title: "Plan fair crew tips", href: "/kilimanjaro/guide/tipping-guide" },
    ],
  },
  {
    title: "For women climbers",
    description: "Practical planning for health questions, gear, privacy and the trail.",
    articles: [
      { title: "Women on Kilimanjaro", href: "/kilimanjaro/guide/women-on-kilimanjaro" },
      { title: "Training and fitness", href: "/kilimanjaro/guide/training-and-fitness" },
      { title: "Packing list", href: "/kilimanjaro/guide/packing-list" },
      { title: "Altitude sickness", href: "/kilimanjaro/guide/altitude-sickness" },
    ],
  },
  {
    title: "Know the numbers",
    description: "Compare difficulty, success-rate claims and seasonal planning with context.",
    articles: [
      { title: "How hard is Kilimanjaro?", href: "/kilimanjaro/guide/how-hard-is-kilimanjaro" },
      { title: "Understand success rates", href: "/kilimanjaro/guide/success-rates" },
      { title: "Choose when to climb", href: "/kilimanjaro/guide/best-time-to-climb" },
    ],
  },
];

export default function GuideHub() {
  const publishedCategories = [...new Set(
    GUIDE_ARTICLES.filter((article) => article.published).map((article) => article.category),
  )];

  return (
    <main className="bg-cream">
      <PageHero
        eyebrow="THE KILIMANJARO CLIMBING GUIDE"
        title="A clear plan for a big mountain."
        subtitle="Practical, honest answers for choosing a route, preparing your body and understanding the costs. She Roars is women-led and welcoming to everyone."
        image={{ src: "/images/kilimanjaro/routes-hero.jpg", alt: "The slopes and summit of Mount Kilimanjaro" }}
        breadcrumbs={[{ title: "Home", href: "/" }, { title: "Kilimanjaro", href: "/kilimanjaro" }, { title: "Climbing Guide", href: "/kilimanjaro/guide" }]}
        primaryCta={{ label: "Browse the FAQ", href: "/kilimanjaro/faq" }}
        secondaryCta={{ label: "Compare routes", href: "/kilimanjaro/routes" }}
      />

      <Section id="guides" background="cream">
        <Container>
          <SectionHeading eyebrow="START WITH YOUR BIG QUESTIONS" title="Choose the guide that fits your next decision" subtitle="Explore practical guidance on dates, costs, training, altitude, packing, rentals and summit night." />
          <nav aria-label="Guide categories" className="mb-7 flex flex-wrap gap-2">
            {publishedCategories.map((category) => (
              <a key={category} href={`#guide-category-${category}`} className="inline-flex min-h-10 items-center rounded-full border border-sand bg-white px-4 text-sm font-semibold text-earth hover:border-terracotta hover:text-terracotta">
                {GUIDE_CATEGORY_LABELS[category]}
              </a>
            ))}
          </nav>
          <div className="space-y-10">
            {publishedCategories.map((category) => (
              <section key={category} id={`guide-category-${category}`} aria-labelledby={`guide-category-heading-${category}`}>
                <h3 id={`guide-category-heading-${category}`} className="mb-4 font-heading text-2xl text-earth">{GUIDE_CATEGORY_LABELS[category]}</h3>
                <div className="grid gap-5 md:grid-cols-3">
                  {GUIDE_ARTICLES.filter((article) => article.published && article.category === category).map((article) => (
                    <article key={article.href} className="flex h-full flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-card">
                      <div className="relative h-52"><SmartImage src={article.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /></div>
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <p className="text-xs font-semibold uppercase tracking-wide text-terracotta">{GUIDE_CATEGORY_LABELS[article.category]} · {article.readTime}</p>
                        <h4 className="mt-3 font-heading text-2xl text-earth">{article.title}</h4>
                        <p className="mt-3 flex-1 text-sm leading-6 text-muted">{article.short}</p>
                        <Link href={article.href} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta underline underline-offset-4">
                          Read the guide <ArrowRight aria-hidden="true" size={16} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/kilimanjaro/faq" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 font-semibold text-white"><Search aria-hidden="true" size={17} />Search all Kilimanjaro FAQs</Link>
            <Link href="/kilimanjaro/routes" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-terracotta px-5 font-semibold text-terracotta"><BookOpen aria-hidden="true" size={17} />Compare routes and days</Link>
          </div>
        </Container>
      </Section>

      <Section id="reading-paths" background="cream">
        <Container>
          <SectionHeading eyebrow="FOLLOW A READING PATH" title="A few useful guides, in order" subtitle="Choose the sequence that matches what you are planning today." />
          <div className="grid gap-5 lg:grid-cols-3">
            {readingPaths.map((path) => (
              <article key={path.title} className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-6">
                <h3 className="font-heading text-2xl text-earth">{path.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{path.description}</p>
                <ol className="mt-5 space-y-3">
                  {path.articles.map((article, index) => (
                    <li key={article.href} className="flex gap-3">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-semibold text-white">{index + 1}</span>
                      <Link href={article.href} className="inline-flex min-h-8 items-center gap-2 text-sm font-semibold text-terracotta underline underline-offset-4">
                        {article.title}<ArrowRight aria-hidden="true" size={14} />
                      </Link>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="featured-questions" background="sand">
        <Container>
          <SectionHeading eyebrow="QUICK ANSWERS" title="Questions climbers ask first" subtitle="Open an answer here or search the full library by topic." />
          <FaqAccordion items={FEATURED_GUIDE_FAQS} />
          <Link href="/kilimanjaro/faq" className="mt-6 inline-flex min-h-11 items-center font-semibold text-terracotta underline underline-offset-4">Explore all Kilimanjaro questions <ArrowRight aria-hidden="true" size={16} className="ml-2" /></Link>
        </Container>
      </Section>

      <RelatedLinks items={[
        { title: "Kilimanjaro routes", href: "/kilimanjaro/routes", description: "Compare route profiles, day counts and itineraries." },
        { title: "Kilimanjaro safety", href: "/kilimanjaro/safety", description: "Read about altitude, health checks and safety planning." },
        { title: "Altitude sickness guide", href: "/kilimanjaro/guide/altitude-sickness", description: "Review warning signs and learn when to tell your guide." },
        { title: "Summit night", href: "/kilimanjaro/guide/summit-night-uhuru-peak", description: "Explore a general summit-night timeline and kit checklist." },
        { title: "Guides and porters", href: "/kilimanjaro/guides-and-porters", description: "Meet the mountain crew and use the tipping calculator." },
        { title: "Group departures", href: "/kilimanjaro/group-departures", description: "Browse scheduled 2027 group climbs." },
      ]} limit={4} />
    </main>
  );
}
