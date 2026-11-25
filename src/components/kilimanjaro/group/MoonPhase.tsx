export default function MoonPhase({ phase, className = "" }: { phase: number; className?: string }) {
  const clamped = Math.max(0, Math.min(1, phase));
  const shadowX = 34 - 62 * clamped;

  return (
    <svg viewBox="0 0 68 68" role="img" aria-label={`${Math.round(clamped * 100)} percent moon illumination`} className={className}>
      <circle cx="34" cy="34" r="31" fill="#e7e5df" />
      <circle cx={shadowX} cy="34" r="31" fill="#28394a" />
      <circle cx="34" cy="34" r="31" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="2" />
    </svg>
  );
}
