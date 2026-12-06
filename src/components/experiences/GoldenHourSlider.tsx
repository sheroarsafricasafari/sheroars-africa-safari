"use client";

import { useState } from "react";

const moments = [
  { label: "Dawn", caption: "Cool early light can reveal mist, silhouettes and activity as the landscape wakes." },
  { label: "Morning", caption: "As the sun rises, the light becomes brighter. Your guide can adjust position and pace to changing conditions." },
  { label: "Midday", caption: "Hard overhead light is often a good time to rest, review images, charge equipment and protect cameras from dust." },
  { label: "Late afternoon", caption: "Lower light adds shape and warmth. The exact timing changes by date, cloud and location." },
  { label: "Dusk", caption: "A brief silhouette opportunity can appear as the sun drops, but the moment depends on the horizon and weather." },
] as const;

export default function GoldenHourSlider() {
  const [index, setIndex] = useState(0);
  const moment = moments[index];
  return (
    <div className="rounded-3xl border border-white/15 bg-white/10 p-5 text-white sm:p-7">
      <label htmlFor="light-moment" className="font-heading text-2xl text-white">Explore how light changes through a safari day</label>
      <input id="light-moment" type="range" min="0" max={moments.length - 1} step="1" value={index} onChange={(event) => setIndex(Number(event.target.value))} aria-valuetext={moment.label} className="mt-5 min-h-11 w-full accent-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" />
      <div className="mt-2 flex justify-between text-xs text-white/75"><span>Dawn</span><span>Midday</span><span>Dusk</span></div>
      <div aria-live="polite" className="mt-5 rounded-2xl bg-[#111d22] p-5">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-200">{moment.label}</p>
        <p className="mt-2 leading-7 text-white/90">{moment.caption}</p>
      </div>
      <p className="mt-3 text-xs leading-5 text-white/75">The slider explains a general pattern. It does not promise a specific clock time or lighting condition.</p>
    </div>
  );
}
