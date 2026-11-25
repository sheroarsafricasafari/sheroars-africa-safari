import Link from "next/link";

export default function InlineGuideCta({
  title,
  description,
  href,
  label,
}: {
  title: string;
  description: string;
  href: string;
  label: string;
}) {
  return (
    <aside className="not-prose my-8 rounded-3xl border border-gold/50 bg-forest p-5 text-cream shadow-card sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">A useful next step</p>
      <h3 className="mt-2 font-heading text-2xl text-white">{title}</h3>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-cream/80">{description}</p>
      <Link href={href} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-gold px-5 font-semibold text-earth underline-offset-4 hover:underline">
        {label}
      </Link>
    </aside>
  );
}
