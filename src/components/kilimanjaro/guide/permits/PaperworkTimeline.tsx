const steps = [
  { when: "12 weeks before", title: "Check your passport", note: "Confirm validity and a blank page. Arrange a medical appointment if you need one." },
  { when: "8 weeks before", title: "Book travel and check cover", note: "Confirm flights, travel insurance and the elevation and evacuation cover in the policy." },
  { when: "4 weeks before", title: "Apply for an e-visa", note: "Most travellers should allow time for official processing and any follow-up." },
  { when: "2 weeks before", title: "Print and organize", note: "Print your visa grant notice and prepare recent, undamaged US dollar notes if needed." },
  { when: "1 week before", title: "Final document check", note: "Keep passport, insurance details and copies easy to reach." },
  { when: "Arrival", title: "Have documents ready", note: "Prepare your passport, entry documents, onward ticket and first hotel address." },
] as const;

export default function PaperworkTimeline() {
  return (
    <ol className="not-prose relative grid gap-3">
      {steps.map((step, index) => (
        <li key={step.when} className="grid gap-2 rounded-2xl border border-sand bg-white p-4 sm:grid-cols-[10rem_1fr] sm:gap-5">
          <div className="flex items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest font-semibold text-white">{index + 1}</span>
            <span className="font-semibold text-terracotta">{step.when}</span>
          </div>
          <div><h3 className="font-heading text-lg text-earth">{step.title}</h3><p className="mt-1 text-sm leading-6 text-muted">{step.note}</p></div>
        </li>
      ))}
    </ol>
  );
}
