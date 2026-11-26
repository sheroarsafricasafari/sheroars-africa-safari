export default function ShellDivider() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-3 py-8 text-[var(--zn-lagoon-deep)]">
      <span className="h-px w-14 bg-current/30" />
      <svg viewBox="0 0 64 24" className="h-6 w-16 fill-none stroke-current" strokeWidth="1.5">
        <path d="M4 17c7-8 13-8 20 0s13 8 20 0 10-7 16 0M18 7c1-3 3-4 5-4s4 1 5 4M39 7c1-3 3-4 5-4s4 1 5 4" />
      </svg>
      <span className="h-px w-14 bg-current/30" />
    </div>
  );
}
