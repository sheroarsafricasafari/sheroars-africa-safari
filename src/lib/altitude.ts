export type AltitudeUrgency = "clear" | "caution" | "urgent";

export const ALTITUDE_SYMPTOMS = [
  { id: "headache", label: "Headache", urgency: "caution" },
  { id: "appetite-nausea", label: "Poor appetite or nausea", urgency: "caution" },
  { id: "dizziness", label: "Dizziness", urgency: "caution" },
  { id: "unusual-fatigue", label: "Unusual tiredness", urgency: "caution" },
  { id: "poor-sleep", label: "Poor sleep", urgency: "caution" },
  { id: "breathless-easy", label: "Breathless on easy slopes", urgency: "caution" },
  { id: "breathless-rest", label: "Breathless at rest", urgency: "urgent" },
  { id: "pink-cough", label: "Cough that will not stop or produces pink or frothy mucus", urgency: "urgent" },
  { id: "confusion", label: "Confusion or odd behaviour", urgency: "urgent" },
  { id: "unsteady", label: "Unsteady walking or unable to walk a straight line", urgency: "urgent" },
  { id: "drowsiness", label: "Drowsiness that is hard to shake", urgency: "urgent" },
] as const;

export function getAltitudeUrgency(selectedSymptoms: string[]): AltitudeUrgency {
  if (selectedSymptoms.some((id) => ALTITUDE_SYMPTOMS.some((symptom) => symptom.id === id && symptom.urgency === "urgent"))) {
    return "urgent";
  }
  return selectedSymptoms.length ? "caution" : "clear";
}

export function oxygenPercent(altitudeM: number): number {
  return Math.round(100 * Math.exp(-altitudeM / 8434));
}

export type SleepAltitudeDay = { sleepM: number };
export type SleepingGain = { night: number; sleepM: number; gainM: number; over500: boolean };

export function sleepingGains(days: SleepAltitudeDay[]): SleepingGain[] {
  const firstDay = days[0];
  if (!firstDay) return [];
  const firstSleep = firstDay.sleepM;
  const altitudes = firstSleep <= 1200
    ? days.map((day) => day.sleepM)
    : [900, ...days.map((day) => day.sleepM)];

  return altitudes.slice(1).map((sleepM, index) => {
    const previousSleep = altitudes[index];
    const gainM = previousSleep === undefined ? 0 : sleepM - previousSleep;
    return { night: index + 1, sleepM, gainM, over500: gainM > 500 };
  });
}

// Example values: oxygenPercent(800) is about 91; oxygenPercent(5895) is about 50.
