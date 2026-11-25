"use client";

import { useEffect, useRef } from "react";
import { ZONES } from "@/data/kilimanjaro";

const layers = [
  { name: "Base", detail: "Quick-dry or merino next to skin.", purpose: "Use from rainforest through the summit zone.", zone: "rainforest" },
  { name: "Mid", detail: "Fleece or soft shell adds an adjustable warm layer.", purpose: "Useful as the route moves into cooler moorland.", zone: "moorland" },
  { name: "Insulation", detail: "A down or synthetic jacket is your warm layer.", purpose: "Bring it for cold camps and summit night.", zone: "alpine-desert" },
  { name: "Shell", detail: "A waterproof outer layer helps block rain and wind.", purpose: "Wear it when conditions call for weather protection.", zone: "summit" },
];

export default function LayerDiagram() {
  const figure = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const node = figure.current;
    if (!node) return;
    const bands = node.querySelectorAll<SVGGElement>(".kili-layer-band");
    const showBands = () => bands.forEach((band) => band.classList.add("is-visible"));
    if (!("IntersectionObserver" in window)) {
      showBands();
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      showBands();
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="not-prose my-5 rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <figcaption className="font-heading text-xl text-earth">Four layers for changing mountain zones</figcaption>
      <svg ref={figure} viewBox="0 0 760 300" role="img" aria-labelledby="layer-title layer-description" className="mt-4 w-full">
        <title id="layer-title">Layering system for Kilimanjaro</title>
        <desc id="layer-description">Base, mid, insulation and shell layers with an example mountain zone for each.</desc>
        {layers.map((layer, index) => {
          const zone = ZONES.find((item) => item.id === layer.zone);
          return (
            <g key={layer.name} className="kili-layer-band" style={{ animationDelay: `${index * 120}ms` }}>
              <rect x="10" y={8 + index * 70} width="740" height="58" rx="14" fill={["#d9e8dc", "#c9d8c8", "#e7d5b1", "#d9c2b4"][index]} />
              <text x="28" y={31 + index * 70} fill="#253b30" fontSize="16" fontWeight="700">{layer.name}</text>
              <text x="145" y={29 + index * 70} fill="#3c403c" fontSize="13">{layer.detail}</text>
              <text x="145" y={47 + index * 70} fill="#5f5b52" fontSize="11">{layer.purpose} {zone?.name ?? ""}</text>
            </g>
          );
        })}
      </svg>
      <p className="mt-3 font-semibold text-terracotta">No cotton.</p>
    </figure>
  );
}
