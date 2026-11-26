"use client";

import { useState } from "react";

const spices = [
  ["Cloves", "The dried flower buds of an evergreen tree.", "Warm, sweet and intensely aromatic.", "Used to flavour rice, tea and marinades.", "Smell before tasting, as the flavour is concentrated."],
  ["Nutmeg and mace", "Nutmeg is the seed; mace is its lacy red covering.", "Nutmeg is warm and sweet, while mace is lighter.", "Both are used in savoury dishes and drinks.", "Compare the whole seed with freshly grated spice."],
  ["Cinnamon", "A fragrant inner bark harvested from a tree.", "Sweet, woody and gently warming.", "It appears in tea, rice and spice blends.", "Ask to smell the bark and powdered spice."],
  ["Black pepper", "A climbing vine produces the familiar peppercorn.", "Sharp, earthy and warm.", "It is used whole or ground in cooking.", "Taste a small amount alongside a ripe fruit."],
  ["Cardamom", "A green pod containing small aromatic seeds.", "Floral, citrusy and warm.", "It flavours coffee, tea and rice.", "Crush a pod gently to release its scent."],
  ["Vanilla", "An orchid vine produces long pods after pollination.", "Soft, sweet and floral.", "It is used in desserts and drinks.", "The aroma is strongest in cured pods."],
  ["Turmeric", "A golden underground rhizome in the ginger family.", "Earthy and mildly bitter.", "It colours and flavours curries and rice.", "Fresh turmeric stains, so handle it carefully."],
  ["Ginger", "A fragrant rhizome used fresh or dried.", "Bright, peppery and warming.", "It is common in tea, marinades and sauces.", "Try the scent of a fresh cut piece."],
  ["Lemongrass", "A tall aromatic grass with a citrus-scented stem.", "Fresh, lemony and herbal.", "It flavours tea, broths and marinades.", "Rub a leaf gently to release the fragrance."],
  ["Tamarind", "A pod with a tangy, sticky fruit pulp.", "Sour, fruity and slightly sweet.", "It adds acidity to sauces and drinks.", "Taste a little with water to notice its tartness."],
];

export default function SpiceGrid() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {spices.map(([name, what, smell, used, tip]) => {
        const expanded = open === name;
        return (
          <article key={name} className="overflow-hidden rounded-2xl border border-white bg-[var(--zn-foam)] shadow-[0_16px_40px_-28px_rgb(11_60_93_/_30%)]">
            <button type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : name)} className="min-h-16 w-full px-4 py-4 text-left font-semibold text-[var(--zn-ocean)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--zn-coral)]">
              <span>{name}</span><span className="float-right text-xl" aria-hidden="true">{expanded ? "−" : "+"}</span>
            </button>
            {expanded ? <div className="space-y-2 border-t border-[var(--zn-lagoon)]/20 px-4 py-4 text-sm leading-6 text-[var(--zn-ocean)]">
              <p>{what}</p><p><strong>You may smell and taste:</strong> {smell}</p><p><strong>In local cooking:</strong> {used}</p><p><strong>Visit tip:</strong> {tip}</p>
            </div> : null}
          </article>
        );
      })}
    </div>
  );
}
