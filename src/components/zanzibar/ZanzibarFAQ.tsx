import FaqAccordion from "@/components/inner/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";

type FAQItem = { q: string; a: string };

export default function ZanzibarFAQ({
  items,
  breadcrumbs,
  includeBreadcrumbs = true,
  includeStructuredData = true,
}: {
  items: readonly FAQItem[];
  breadcrumbs: { title: string; href: string }[];
  includeBreadcrumbs?: boolean;
  includeStructuredData?: boolean;
}) {
  const faqItems = items.map(({ q, a }) => ({ question: q, answer: a }));
  return (
    <>
      <FaqAccordion items={faqItems} />
      {includeStructuredData ? <JsonLd data={buildFaqJsonLd(faqItems)} /> : null}
      {includeBreadcrumbs ? <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} /> : null}
    </>
  );
}
