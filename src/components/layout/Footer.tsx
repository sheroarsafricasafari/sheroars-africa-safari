import Link from "next/link";
import { siteConfig, footerLinks } from "@/data/site";
import Logo from "@/components/layout/Logo";
import SocialIcon from "@/components/layout/SocialIcon";
import NewsletterForm from "@/components/layout/NewsletterForm";
import CurrentYear from "@/components/ui/CurrentYear";
import ReviewPlatformStrip from "@/components/kilimanjaro/reviews/ReviewPlatformStrip";
import type { SocialName } from "@/components/layout/SocialIcon";

const footerIcons: { name: SocialName; label: string; href: string }[] = [
  { name: "instagram", label: "Instagram", href: siteConfig.socials.instagram },
  { name: "facebook", label: "Facebook", href: siteConfig.socials.facebook },
  { name: "tiktok", label: "TikTok", href: siteConfig.socials.tiktok },
  { name: "x", label: "X", href: "" },
  { name: "youtube", label: "YouTube", href: siteConfig.socials.youtube },
  { name: "googleMaps", label: "Google Maps", href: siteConfig.mapUrl },
] as const;

function configuredHref(href: string) {
  return href && !href.toLowerCase().includes("replace") ? href : null;
}

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="min-w-0">
      <h2 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-gold">{title}</h2>
      <ul className="grid gap-3 text-sm text-cream/80">
        {links.map((link) => <li key={link.href}><Link className="hover:text-gold" href={link.href}>{link.label}</Link></li>)}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
        <div className="grid min-w-0 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_0.9fr_1fr]">
          <div className="min-w-0">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-6 text-cream/75">A women-led travel company crafting safaris, Kilimanjaro climbs and Zanzibar escapes across Tanzania.</p>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-gold">Follow and find us</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {footerIcons.map(({ name, label, href }) => {
                const icon = <SocialIcon name={name} className={`size-8 object-contain${name === "x" ? " invert" : ""}`} />;
                const safeHref = configuredHref(href);
                return safeHref
                  ? <a key={name} href={safeHref} target="_blank" rel="noopener noreferrer" aria-label={label} className="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">{icon}</a>
                  : <span key={name} role="img" title={`${label} link not configured`} aria-label={`${label} link not configured`} className="cursor-not-allowed opacity-75">{icon}</span>;
              })}
            </div>
            <NewsletterForm />
          </div>
          <LinkColumn title="Safaris" links={footerLinks.safaris} />
          <LinkColumn title="Kilimanjaro" links={footerLinks.kilimanjaro} />
          <LinkColumn title="Explore" links={footerLinks.explore} />
          <div className="min-w-0">
            <LinkColumn title="Company" links={footerLinks.company} />
            <div className="mt-6 grid gap-2 text-sm text-cream/75">
              {siteConfig.address ? <p>{siteConfig.address}</p> : null}
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">{siteConfig.email}</a>
              <a href={`tel:${siteConfig.phoneTel}`} className="hover:text-gold">{siteConfig.phoneDisplay}</a>
              <a href={siteConfig.whatsappUrlWithMessage(siteConfig.defaultWhatsappMessage)} className="hover:text-gold">WhatsApp us</a>
            </div>
          </div>
        </div>
        <ReviewPlatformStrip className="mt-10" />
        <div className="flex flex-col gap-4 pt-6 text-xs text-cream/65 md:flex-row md:items-center md:justify-between">
          <p>© <CurrentYear /> SheRoarsAfricaSafari. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold">Terms</Link>
            <Link href="/booking-terms" className="hover:text-gold">Booking Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
