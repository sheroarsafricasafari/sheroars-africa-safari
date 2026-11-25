"use client";

import usePersistentChecklist from "./usePersistentChecklist";
import PrintSectionButton from "./PrintSectionButton";

const storageKey = "sheroars-altitude-prevention-v1";
const items = [
  ["Choose 8 or more days if you can.", "More days can give your body more time to adapt."],
  ["Spend time at altitude before you go if possible.", "A few nights around 2,500 to 2,750 m or a Mount Meru climb can help prepare."],
  ["Arrive a day early and rest.", "Use the time to settle in before the climb begins."],
  ["Walk slowly.", "A steady pace avoids unnecessary exertion."],
  ["Drink steadily.", "Keep fluids accessible and follow your guide's advice."],
  ["Eat even when your appetite is low.", "Small, familiar food can be easier to manage."],
  ["Avoid alcohol and sedatives as sleep aids.", "They are not a safe solution to altitude sleep problems."],
  ["Keep warm.", "Use layers and change promptly if you are cold or wet."],
  ["Tell your guide about every symptom.", "Early, honest communication gives the team a chance to respond."],
  ["Do not hide a headache.", "Do not ascend to sleep while you have altitude symptoms."],
];
const itemLabels = new Set(items.map(([label]) => label));

export default function AltitudePreventionChecklist() {
  const { checked, storageMessage, updateChecked } = usePersistentChecklist(
    storageKey,
    itemLabels,
    "This browser could not restore saved checks. You can still use the checklist for this visit.",
    "This browser could not save the checklist. Your checks will remain until you leave the page.",
  );

  function toggle(label: string) {
    updateChecked(checked.includes(label) ? checked.filter((value) => value !== label) : [...checked, label]);
  }

  return (
    <section data-printable="altitude-checklist" className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="kili-guide-print-hide flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm font-semibold text-earth">{checked.length} of {items.length} checked</p>
        <PrintSectionButton target="altitude-checklist">Print checklist</PrintSectionButton>
      </div>
      {storageMessage ? <p role="status" className="mt-3 text-sm text-muted">{storageMessage}</p> : null}
      <ul className="mt-4 grid gap-3">
        {items.map(([label, why]) => (
          <li key={label}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-sand p-3">
              <input type="checkbox" checked={checked.includes(label)} onChange={() => toggle(label)} className="mt-1 size-4 accent-terracotta" />
              <span><span className="block text-sm font-semibold text-earth">{label}</span><span className="mt-1 block text-sm leading-5 text-muted">{why}</span></span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
