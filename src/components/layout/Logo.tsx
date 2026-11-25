import Image from "next/image";
import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="She Roars Africa Safari home" className={`inline-flex items-center gap-2 leading-none ${light ? "text-cream" : "text-earth"}`}>
      <Image
        src="/Logo/She%20roars%20Logo.svg"
        alt=""
        aria-hidden="true"
        width={56}
        height={56}
        className={`shrink-0 object-contain ${light ? "size-14" : "size-11"}`}
      />
      <span className="flex flex-col">
        <span className="font-heading text-2xl font-semibold tracking-tight">She Roars</span>
        <span className="mt-1 text-[9px] font-bold tracking-[0.3em]">AFRICA SAFARI</span>
      </span>
    </Link>
  );
}
