import PrintButton from "@/components/ui/PrintButton";

const items = [
  ["How many porters per climber?", "Our mid-range model uses three porters per climber. The exact crew arrangement is confirmed in your written quote."],
  ["What do porters earn per day?", "Ask for the current wage details and how payment is made. Porter standards call for at least the applicable legal minimum and prompt payment after the climb."],
  ["Is there a load limit, and are loads weighed?", "The published client-equipment maximum is 20 kg per porter, with loads weighed at the park gate. Ask how loads are checked during the climb."],
  ["Where do porters sleep and what do they eat?", "Ask the operator to describe the actual shelter, sleeping equipment and daily meals for the crew."],
  ["Do porters get clothing and gear?", "Ask which clothing and equipment the operator provides and what crew members need to bring."],
  ["How are tips distributed and is it written down?", "Ask for a clear, written distribution that each crew member can understand."],
  ["Are all guides licensed, and what first-aid training do they have?", "Guides must be licensed through the national park system. Ask for the exact licence and current first-aid qualification details."],
  ["Do you carry a pulse oximeter, emergency oxygen and a stretcher plan?", "Ask which equipment is available, who carries it and how evacuation decisions are made."],
];

export default function EightQuestions() {
  return (
    <div className="printable-checklist rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="text-sm leading-6 text-muted">Choose your operator by how they treat their team. Here are the questions that tell you.</p>
        <PrintButton label="Print or save as PDF" />
      </div>
      <ol className="space-y-3">{items.map(([question, answer]) => <li key={question} className="rounded-2xl border border-sand p-4">
        <h3 className="font-semibold text-earth">{question}</h3>
        <details className="mt-2 print:hidden"><summary className="min-h-10 cursor-pointer font-semibold text-terracotta">Our answers</summary><p className="mt-2 text-sm leading-6 text-muted">{answer}</p></details>
        <p className="hidden text-sm leading-6 text-muted print:block">{answer}</p>
      </li>)}</ol>
    </div>
  );
}
