import type { MetadataRoute } from "next";
import { GUIDE_ARTICLES } from "@/data/kilimanjaro-guide";
import { siteConfig } from "@/data/site";
import { createSectionSitemap } from "@/lib/section-sitemap";

export default function sitemap(): MetadataRoute.Sitemap {
  const sectionPages = createSectionSitemap(["/kilimanjaro"]);
  const publishedGuides = GUIDE_ARTICLES
    .filter((article) => article.published)
    .map((article) => ({ url: new URL(article.href, siteConfig.url).toString() }));

  return [...new Map([...sectionPages, ...publishedGuides].map((page) => [page.url, page])).values()];
}
