import { SUMMIT_TIMELINE, SUMMIT_TIMELINE_MINUTES } from "@/data/kilimanjaro-summit-night";

const width = 760;
const height = 300;
const left = 44;
const right = 20;
const top = 28;
const bottom = 40;
const minAltitude = 3000;
const maxAltitude = 6000;

function xAt(index: number) {
  const first = SUMMIT_TIMELINE_MINUTES[0] ?? 900;
  const last = SUMMIT_TIMELINE_MINUTES[SUMMIT_TIMELINE_MINUTES.length - 1] ?? 2340;
  return left + ((SUMMIT_TIMELINE_MINUTES[index] - first) / (last - first)) * (width - left - right);
}

function yAt(altitude: number) {
  return top + ((maxAltitude - altitude) / (maxAltitude - minAltitude)) * (height - top - bottom);
}

const linePath = SUMMIT_TIMELINE.map((entry, index) => `${index === 0 ? "M" : "L"} ${xAt(index)} ${yAt(entry.altitudeM)}`).join(" ");
const labelledPoints = new Set(["Arrive at high camp", "Stella Point", "Uhuru Peak", "Arrive at Mweka Camp"]);

export default function SummitProfile() {
  return (
    <figure className="not-prose overflow-x-auto rounded-3xl border border-sand bg-forest p-4 shadow-card sm:p-6">
      <figcaption className="font-heading text-xl text-white">The summit night profile</figcaption>
      <p className="mt-1 text-sm leading-6 text-white/75">A typical Machame and Lemosho sequence from high camp through the summit attempt and descent.</p>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="summit-profile-title summit-profile-description" className="mt-4 min-w-[640px]">
        <title id="summit-profile-title">Kilimanjaro summit-night altitude profile</title>
        <desc id="summit-profile-description">The profile rises from Barafu Camp to Stella Point and Uhuru Peak, then descends toward Mweka Camp.</desc>
        <defs>
          <radialGradient id="summit-sunrise"><stop stopColor="#f4c778" stopOpacity=".75" /><stop offset="1" stopColor="#f4c778" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="60" cy="58" r="20" fill="#f3d9a1" opacity=".8" />
        <text x="60" y="95" textAnchor="middle" fill="#fff" fontSize="11">moon</text>
        <circle cx={width - 100} cy="75" r="85" fill="url(#summit-sunrise)" />
        {[3000, 4000, 5000, 6000].map((altitude) => <g key={altitude}><line x1={left} x2={width - right} y1={yAt(altitude)} y2={yAt(altitude)} stroke="#ffffff" strokeOpacity=".2" strokeDasharray="4 6" /><text x={left - 7} y={yAt(altitude) + 4} textAnchor="end" fill="#ffffff" fillOpacity=".75" fontSize="10">{altitude.toLocaleString()}</text></g>)}
        <path d={linePath} fill="none" stroke="#f4c778" strokeWidth="4" strokeLinejoin="round" className="summit-profile-line" />
        {SUMMIT_TIMELINE.map((entry, index) => (
          <g key={`${entry.time}-${entry.title}`}>
            <circle cx={xAt(index)} cy={yAt(entry.altitudeM)} r={labelledPoints.has(entry.title) ? 5 : 3} fill="#ffffff" stroke="#263b30" strokeWidth="1.5" />
            {labelledPoints.has(entry.title) ? <text x={xAt(index)} y={yAt(entry.altitudeM) - 12} textAnchor="middle" fill="#ffffff" fontSize="10">{entry.title.replace("Arrive at ", "")}</text> : null}
          </g>
        ))}
        <text x={left} y={height - 10} fill="#ffffff" fillOpacity=".75" fontSize="10">15:00</text>
        <text x={width - right} y={height - 10} textAnchor="end" fill="#ffffff" fillOpacity=".75" fontSize="10">15:00 next day</text>
      </svg>
    </figure>
  );
}
