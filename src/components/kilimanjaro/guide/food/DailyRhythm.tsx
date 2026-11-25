import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { DAILY_RHYTHM } from "@/data/kilimanjaro-food";

export default function DailyRhythm() {
  return (
    <div className="not-prose relative">
      <div aria-hidden="true" className="absolute left-[3.55rem] top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-gold via-terracotta to-forest sm:block" />
      <StaggerGroup className="grid gap-3">
        {DAILY_RHYTHM.map((item, index) => (
          <StaggerItem key={item.time} className="relative grid gap-3 rounded-2xl border border-sand bg-white p-4 shadow-sm sm:grid-cols-[5.5rem_1fr] sm:items-center sm:gap-6 sm:pl-10">
            <span className="font-heading text-xl text-terracotta">{item.time}</span>
            <div>
              <h3 className="font-semibold text-earth">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{item.note}</p>
            </div>
            {index === 0 || index === DAILY_RHYTHM.length - 1 ? <span className="sr-only">Start of the daily camp timeline</span> : null}
          </StaggerItem>
        ))}
      </StaggerGroup>
      <p className="mt-3 text-xs leading-5 text-muted">Times are indicative. Your guide sets the plan each day.</p>
    </div>
  );
}
