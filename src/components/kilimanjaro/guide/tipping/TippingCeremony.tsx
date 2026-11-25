import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

const steps = [
  ["Gather the crew", "The guide brings the team together at the agreed time."],
  ["Share the total", "Give the guide the agreed total or prepare individual envelopes."],
  ["Read the amounts", "Make each role's distribution clear to the crew."],
  ["Confirm the record", "A written distribution lets each crew member see what they are due."],
  ["Say thank you", "Finish with thanks and any songs or words the team chooses to share."],
] as const;

export default function TippingCeremony() {
  return (
    <div className="not-prose">
      <StaggerGroup className="grid gap-3 sm:grid-cols-2">
        {steps.map(([title, text], index) => <StaggerItem key={title} className="flex gap-4 rounded-2xl border border-sand bg-white p-5"><span className="font-heading text-3xl text-gold">0{index + 1}</span><div><h3 className="font-heading text-lg text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></div></StaggerItem>)}
      </StaggerGroup>
      <p className="mt-4 text-sm leading-6 text-muted">Transparent written records help everyone understand how tips are shared. If you prefer, ask whether individual envelopes are suitable for your crew.</p>
      {/* TODO(CONFIRM): confirm the operator's actual ceremony process and whether the owner prefers individual envelopes. */}
    </div>
  );
}
