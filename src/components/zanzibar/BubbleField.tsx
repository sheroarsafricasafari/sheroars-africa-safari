import type { CSSProperties } from "react";

const bubbles = [
  { left: "7%", size: 12, delay: "0s", duration: "8s" },
  { left: "17%", size: 8, delay: "2s", duration: "10s" },
  { left: "29%", size: 14, delay: "1s", duration: "9s" },
  { left: "43%", size: 9, delay: "3s", duration: "11s" },
  { left: "56%", size: 13, delay: "0.5s", duration: "8.5s" },
  { left: "69%", size: 7, delay: "2.5s", duration: "10s" },
  { left: "80%", size: 12, delay: "1.5s", duration: "9.5s" },
  { left: "92%", size: 9, delay: "3.5s", duration: "11s" },
];

export default function BubbleField() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 overflow-hidden max-[479px]:hidden">
      {bubbles.map((bubble) => (
        <span
          key={bubble.left}
          className="zanzibar-bubble absolute bottom-0 rounded-full border border-white/50 bg-white/10"
          style={{ left: bubble.left, width: bubble.size, height: bubble.size, "--bubble-delay": bubble.delay, "--bubble-duration": bubble.duration } as CSSProperties}
        />
      ))}
    </div>
  );
}
