const timeline = [
  { when: "6 months before", text: "If you want to explore period-management options, discuss the choices and lead time with your doctor." },
  { when: "3 months before", text: "Arrange a mountain or travel medicine appointment. Ask about an iron blood test, urinary tract infection advice and regular medicines." },
  { when: "6 weeks before", text: "Finalize personal medical plans and the supplies you will take." },
  { when: "2 weeks before", text: "Pack documents and prescriptions in their original packaging." },
] as const;

const questions = [
  "Would a high-altitude climb be appropriate for my health history?",
  "Should I have a blood test to check my iron level?",
  "What should I consider if I want to manage or delay a period?",
  "How far ahead should I start any change to contraception?",
  "What should I know about clot risks and my personal history?",
  "What should I carry for urinary symptoms or hygiene needs?",
  "Do my regular medicines need any travel planning?",
  "What symptoms mean I should seek medical care?",
] as const;

export default function DoctorTimeline() {
  return (
    <div className="not-prose space-y-5">
      <ol className="grid gap-3">
        {timeline.map((item, index) => <li key={item.when} className="flex gap-4 rounded-2xl border border-sand bg-white p-4"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest text-sm font-semibold text-white">{index + 1}</span><div><h3 className="font-semibold text-terracotta">{item.when}</h3><p className="mt-1 text-sm leading-6 text-muted">{item.text}</p></div></li>)}
      </ol>
      <div className="rounded-2xl border border-gold/40 bg-white p-5">
        <h3 className="font-heading text-xl text-earth">Questions to ask your doctor</h3>
        <ol className="mt-3 grid gap-2 sm:grid-cols-2">{questions.map((question) => <li key={question} className="flex gap-2 text-sm leading-6 text-muted"><span className="font-semibold text-terracotta">•</span>{question}</li>)}</ol>
      </div>
    </div>
  );
}
