export default function CausticsLayer({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`zanzibar-caustics pointer-events-none absolute inset-0 ${className}`} />;
}
