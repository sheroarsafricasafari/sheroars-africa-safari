import { oxygenPercent } from "@/lib/altitude";

const markers = [
  { place: "Moshi", altitudeM: 800 },
  { place: "Machame Gate", altitudeM: 1800 },
  { place: "Shira Camp", altitudeM: 3800 },
  { place: "Barafu Camp", altitudeM: 4673 },
  { place: "Uhuru Peak", altitudeM: 5895 },
];

export default function AltitudeOxygenChart() {
  return (
    <figure className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <figcaption className="font-heading text-xl text-earth">Approximate oxygen available compared with sea level</figcaption>
      <p className="mt-2 text-sm leading-6 text-muted">The values use an approximate atmospheric model and illustrate how oxygen availability changes with elevation.</p>
      <ol className="mt-5 grid gap-3 sm:grid-cols-2">
        {markers.map((marker) => {
          const oxygen = oxygenPercent(marker.altitudeM);
          return (
            <li key={marker.place} className="rounded-xl bg-cream/70 p-3">
              <div className="flex items-center justify-between gap-3 text-sm"><span className="font-semibold text-earth">{marker.place}</span><span className="text-muted">{marker.altitudeM.toLocaleString()} m · {oxygen}%</span></div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand" role="img" aria-label={`${marker.place}: about ${oxygen}% oxygen availability`}>
                <div className="h-full rounded-full bg-forest" style={{ width: `${oxygen}%` }} />
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-xs leading-5 text-muted">At Uhuru Peak, available oxygen is roughly half of sea-level levels. This is an approximation, not a medical measurement.</p>
    </figure>
  );
}
