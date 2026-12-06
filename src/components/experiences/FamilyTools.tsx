"use client";

import { useState } from "react";

const ageGuidance = [
  { value: "under4", label: "Under 4", text: "Keep outings short, plan around naps and familiar routines, and confirm the camp's minimum age and supervision rules. Tarangire or Lake Manyara may be easier to plan than a long Serengeti transfer.", parks: "Tarangire and Lake Manyara, subject to route and camp rules", length: "A short trip with a private vehicle and time to rest", activity: "Simple animal spotting from the vehicle" },
  { value: "age4to7", label: "4 to 7", text: "A private vehicle can help with breaks and an adjustable pace. A shorter northern-circuit plan with a midday rest may suit this age range.", parks: "Lake Manyara, Tarangire or Ngorongoro, with current rules checked", length: "Four to six days is a starting point, not a rule", activity: "Spotting games, stories and short drives", },
  { value: "age8to11", label: "8 to 11", text: "Many children enjoy a mix of wildlife drives, a notebook or map activity and a comfortable camp break. Longer routes should include rest time.", parks: "Tarangire, Ngorongoro and central Serengeti, depending on travel time", length: "Five to eight days can allow a varied route", activity: "A wildlife checklist, binoculars and guide-led learning" },
  { value: "age12to15", label: "12 to 15", text: "Older children may enjoy longer drives and a broader route, while still needing downtime. Check the age rules for optional activities before planning them.", parks: "Northern circuit or Serengeti, with transfer time considered", length: "Seven to ten days may allow a less rushed route", activity: "Photography, bird spotting and longer game drives" },
  { value: "age16plus", label: "16 and over", text: "Teenagers and young adults can help choose the route and daily rhythm. Discuss each traveller's interests and comfort with early starts.", parks: "Choose parks around the group's interests and available days", length: "Build around the group's dates and rest needs", activity: "A shared checklist, photography or a cultural visit by arrangement" },
] as const;

// TODO(CONFIRM): Confirm age bands, age guidance, park suitability and suggested trip lengths with the safari team.
const animals = [
  ["🐘", "Elephant"], ["🦒", "Giraffe"], ["🦓", "Zebra"], ["🦁", "Lion"],
  ["🐃", "Buffalo"], ["🦛", "Hippo"], ["🐆", "Cheetah"], ["🐆", "Leopard"],
  ["🐾", "Hyena"], ["🐗", "Warthog"], ["🐒", "Baboon"], ["🐒", "Vervet monkey"],
  ["🐃", "Wildebeest"], ["🦌", "Gazelle"], ["🪶", "Ostrich"], ["🦩", "Flamingo"],
  ["🐊", "Crocodile"], ["🦅", "Eagle"], ["🌳", "Baobab"], ["🐜", "Termite mound"],
  ["🪶", "Secretarybird"], ["🦌", "Dik-dik"], ["🦌", "Impala"], ["🦏", "Rhino"],
] as const;

export function ChooserByAge() {
  const [age, setAge] = useState<(typeof ageGuidance)[number]["value"]>("age8to11");
  const guidance = ageGuidance.find((item) => item.value === age) ?? ageGuidance[2];
  return (
    <div className="rounded-3xl bg-white p-5 shadow-card sm:p-7">
      <fieldset>
        <legend className="font-heading text-2xl text-earth">What age range are you planning for?</legend>
        <p className="mt-2 text-sm text-muted">Our guidance, not a rule. Confirm ages and policies for the exact route and accommodation.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {ageGuidance.map((item) => <button key={item.value} type="button" aria-pressed={age === item.value} onClick={() => setAge(item.value)} className={`min-h-11 rounded-full border px-4 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta ${age === item.value ? "border-forest bg-forest text-white" : "border-earth/20 text-earth"}`}>{item.label}</button>)}
        </div>
      </fieldset>
      <div aria-live="polite" className="mt-5 rounded-2xl bg-sand p-5">
        <h3 className="font-semibold text-earth">{guidance.label}: planning notes</h3>
        <p className="mt-2 leading-7 text-muted">{guidance.text}</p>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div><dt className="font-semibold text-earth">Park ideas</dt><dd className="mt-1 leading-6 text-muted">{guidance.parks}</dd></div>
          <div><dt className="font-semibold text-earth">Trip length</dt><dd className="mt-1 leading-6 text-muted">{guidance.length}</dd></div>
          <div><dt className="font-semibold text-earth">Possible activities</dt><dd className="mt-1 leading-6 text-muted">{guidance.activity}</dd></div>
        </dl>
        <p className="mt-3 text-sm leading-6 text-muted">Age guidance is general, not a medical or safety assessment. Confirm child fees, seats, room occupancy and activity rules with the provider.</p>
      </div>
    </div>
  );
}

export function SpottersChecklist() {
  const [checked, setChecked] = useState<string[]>([]);
  return (
    <fieldset className="printable-checklist rounded-3xl border border-earth/10 bg-white p-5 shadow-card sm:p-7">
      <legend className="px-2 font-heading text-2xl text-earth">Family spotter&apos;s checklist</legend>
      <p className="mt-2 text-sm leading-6 text-muted">Tick something you hope to look for together. These are ideas, not promised sightings.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {animals.map(([icon, animal]) => {
          const isChecked = checked.includes(animal);
          return (
            <label key={animal} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 ${isChecked ? "border-forest bg-forest/5" : "border-earth/10"}`}>
              <input type="checkbox" checked={isChecked} onChange={() => setChecked((current) => isChecked ? current.filter((value) => value !== animal) : [...current, animal])} className="size-4 accent-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta" />
              <span aria-hidden="true" className="text-xl">{icon}</span><span className="font-semibold text-earth">{animal}</span>
            </label>
          );
        })}
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-sand" role="progressbar" aria-label="Possible wildlife checklist progress" aria-valuemin={0} aria-valuemax={animals.length} aria-valuenow={checked.length}><div className="h-full bg-forest transition-[width] motion-reduce:transition-none" style={{ width: `${checked.length / animals.length * 100}%` }} /></div>
      <p aria-live="polite" className="mt-2 text-sm text-muted">You have marked {checked.length} of {animals.length} possible wildlife ideas. No sighting is guaranteed.</p>
      <button type="button" onClick={() => window.print()} className="mt-3 min-h-11 rounded-full border border-earth/20 px-4 text-sm font-semibold text-earth focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta print:hidden">Print the checklist</button>
    </fieldset>
  );
}
