export default function WaveDivider({
  from,
  to,
  variant = "gentle",
  flip = false,
}: {
  from: string;
  to: string;
  variant?: "gentle" | "double" | "foam";
  flip?: boolean;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 overflow-hidden ${flip ? "rotate-180" : ""}`}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-[108%]">
        <path className="zanzibar-wave-drift-slow" fill={from} d="M0 42C180 84 310 9 500 44s310 58 470 11 300-36 470-2v67H0z" />
        {variant !== "gentle" ? <path className="zanzibar-wave-drift" fill={variant === "foam" ? "var(--zn-foam)" : to} opacity={variant === "foam" ? 0.9 : 0.52} d="M0 62c190-42 300 35 490 5s315-68 490-10 300 36 460 2v69H0z" /> : null}
        <path fill={to} d="M0 82c190-38 295 29 470 9s334-53 520-12 310 25 450-3v44H0z" />
      </svg>
    </div>
  );
}
