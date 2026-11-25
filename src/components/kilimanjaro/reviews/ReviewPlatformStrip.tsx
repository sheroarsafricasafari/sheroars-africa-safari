import { siteConfig } from "@/data/site";

const platforms = [
  { label: "Google", href: siteConfig.reviews.google },
  { label: "Tripadvisor", href: siteConfig.reviews.tripadvisor },
].filter((platform) => /^https?:\/\/\S+$/i.test(platform.href));

export default function ReviewPlatformStrip({ className = "" }: { className?: string }) {
  if (!platforms.length) return null;
  return <nav aria-label="Review us on" className={`${className} rounded-3xl bg-forest p-5 text-white sm:flex sm:items-center sm:justify-between`}><div><p className="font-heading text-xl">Already travelled with us?</p><p className="mt-1 text-sm text-cream/75">Share your experience on a review platform.</p></div><div className="mt-4 flex flex-wrap gap-3 sm:mt-0">{platforms.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-4 font-semibold text-white hover:bg-white/10">{label}</a>)}</div></nav>;
}
