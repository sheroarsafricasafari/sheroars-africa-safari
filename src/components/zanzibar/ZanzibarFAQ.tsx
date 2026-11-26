import FaqAccordion from "@/components/inner/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";

type FAQItem = { q: string; a: string };

export default function ZanzibarFAQ({
  items,
  breadcrumbs,
}: {
  items: readonly FAQItem[];
  breadcrumbs: { title: string; href: string }[];
}) {
  const faqItems = items.map(({ q, a }) => ({ question: q, answer: a }));
  return (
    <>
      <FaqAccordion items={faqItems} />
      <JsonLd data={buildFaqJsonLd(faqItems)} />
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
    </>
  );
}
