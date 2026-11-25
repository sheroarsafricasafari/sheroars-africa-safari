import { TRAINING_PHASES, type TrainingPhase } from "@/data/kilimanjaro-training";

export type TrainingLevel = "Just starting" | "Active" | "Very active";

export type TrainingWeek = {
  week: number;
  phase: string;
  longHike: string;
  cardio: string;
  strength: string;
  pack: string;
  rest: string;
  note: string;
};

function withAvailableDays(phase: TrainingPhase, daysPerWeek: number): TrainingPhase {
  const cardioSessions = daysPerWeek <= 3 ? 1 : 2;
  const strengthSessions = daysPerWeek <= 4 ? "1 strength session" : "2 strength sessions";
  const cardioDescription = phase.cardio.replace(/^\d+\s+(?:easy\s+)?sessions?\s+of\s+/, "");
  const strengthDescription = phase.strength.replace(/^\d+ sessions? /, "");
  return {
    ...phase,
    cardio: `${cardioSessions} ${cardioSessions === 1 ? "session" : "sessions"} of ${cardioDescription}${daysPerWeek >= 5 ? "; include an easy walk" : ""}`,
    strength: phase.phase === "Taper" ? "None" : `${strengthSessions} ${strengthDescription}`,
  };
}

export function planFor(weeks: number, level: TrainingLevel, daysPerWeek: number): TrainingWeek[] {
  const totalWeeks = Math.max(4, Math.min(20, Math.round(Number.isFinite(weeks) ? weeks : 12)));
  const availableDays = Math.max(3, Math.min(6, Math.round(Number.isFinite(daysPerWeek) ? daysPerWeek : 3)));
  const basePhase = TRAINING_PHASES.find((phase) => phase.phase === "Base");
  const taperPhase = TRAINING_PHASES.find((phase) => phase.phase === "Taper");
  if (!basePhase || !taperPhase) throw new Error("Training plan base and taper phases must be defined.");
  const addedBaseWeeks = Math.max(0, totalWeeks - 12);
  const phases = Array.from({ length: addedBaseWeeks }, () => basePhase);
  const core = TRAINING_PHASES.flatMap((phase) => {
    const [startText, endText] = phase.weeks.split(" to ");
    const start = Number(startText);
    const end = Number(endText ?? startText);
    return Array.from({ length: end - start + 1 }, () => phase);
  });
  const planned = totalWeeks < 12
    ? [...core.slice(12 - totalWeeks, 11), taperPhase]
    : [...phases, ...core].slice(0, totalWeeks - 1).concat(taperPhase);

  return planned.map((base, index) => {
    const phase = withAvailableDays(base, availableDays);
    const isTaper = base.phase === "Taper";
    return {
      week: index + 1,
      phase: phase.phase,
      longHike: phase.longHike,
      cardio: phase.cardio,
      strength: phase.strength,
      pack: phase.pack,
      rest: "At least one full rest day each week.",
      note: [
        phase.focus,
        availableDays === 6 ? "Add one separate, very easy walk and keep at least one full rest day." : availableDays === 5 ? "Use extra available days for rest or gentle mobility." : "Use extra available days for rest or gentle mobility.",
        "Take an easier week if you feel run down.",
        totalWeeks < 12 ? "A short runway. Keep the long hikes, build them quickly but sensibly, and choose an itinerary of 8 days or more." : "",
        totalWeeks < 6 ? "Talk to your doctor and to us before you commit." : "",
        isTaper ? "Reduce effort and arrive rested." : "",
        level === "Just starting" && addedBaseWeeks > 0 && index < Math.min(4, addedBaseWeeks) ? "Extra base week for building the habit." : "",
      ].filter(Boolean).join(" "),
    };
  });
}

// Examples: planFor(12, "Active", 5) ends with week 12 in Taper;
// planFor(8, "Active", 4) returns 8 weeks and ends in Taper;
// planFor(16, "Just starting", 3) begins with 4 Base weeks.
