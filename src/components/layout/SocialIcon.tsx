import Image from "next/image";

export type SocialName = "instagram" | "facebook" | "tiktok" | "x" | "youtube" | "googleMaps" | "whatsapp";

const iconPaths: Record<Exclude<SocialName, "whatsapp">, string> = {
  instagram: "/Icons/instagram.svg",
  facebook: "/Icons/facebook.svg",
  tiktok: "/Icons/Tiktok.svg",
  x: "/Icons/twitter-x-seeklogo-2.svg",
  youtube: "/Icons/Youtube.svg",
  googleMaps: "/Icons/google-maps.svg",
};

export default function SocialIcon({ name, className }: { name: SocialName; className?: string }) {
  if (name === "whatsapp") {
    return <svg viewBox="0 0 24 24" aria-hidden="true" className={className}><path fill="currentColor" d="M20 3.9A11.8 11.8 0 0 0 12 1C5.9 1 1 5.9 1 12c0 1.9.5 3.8 1.4 5.4L1 23l5.8-1.5a11 11 0 0 0 5.2 1.3h.1c6.1 0 11-4.9 11-11 0-2.9-1.1-5.7-3.1-7.9ZM12.1 21a9.1 9.1 0 0 1-4.6-1.2l-.3-.2-3.4.9.9-3.3-.2-.3A9.1 9.1 0 1 1 12.1 21Zm5-6.8c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.9 1-.2.2-.3.2-.6.1-.3-.2-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.1-.3 0-.4.1-.5l.4-.5.3-.4c.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.2s1 2.5 1.1 2.6c.1.2 1.9 2.9 4.6 4.1.6.3 1.1.5 1.4.6.6.2 1.2.2 1.6.1.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.1.2-1.3-.1-.1-.3-.2-.6-.3Z" /></svg>;
  }

  return <Image src={iconPaths[name]} alt="" aria-hidden="true" width={24} height={24} className={className} />;
}
