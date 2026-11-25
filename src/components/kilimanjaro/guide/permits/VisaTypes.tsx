import { VISA_TYPES } from "@/data/kilimanjaro-permits";

export default function VisaTypes() {
  return (
    <div className="not-prose grid gap-3 sm:grid-cols-2">
      {VISA_TYPES.map((visa) => (
        <article key={visa.id} className="rounded-2xl border border-sand bg-white p-5 shadow-sm">
          <h3 className="font-heading text-xl text-earth">{visa.name}</h3>
          <p className="mt-2 text-sm font-semibold text-terracotta">Typically {visa.fee}</p>
          <p className="mt-2 text-sm leading-6 text-muted">{visa.for}. {visa.note}</p>
        </article>
      ))}
    </div>
  );
}
