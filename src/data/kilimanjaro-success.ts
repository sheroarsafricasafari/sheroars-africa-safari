export const SUCCESS_NOTICE = "Operator-reported and unverified. Treat as a guide for comparing itineraries, not as a prediction of your own result.";

export const SUCCESS_BY_DAYS_RANGES = [
  { days: 5, low: 0, high: 30, label: "about 30 percent or less" },
  { days: 6, low: 50, high: 70, label: "about 50 to 70 percent" },
  { days: 7, low: 80, high: 85, label: "about 80 to 85 percent" },
  { days: 8, low: 90, high: 100, label: "about 90 percent or more" },
  { days: 9, low: 90, high: 95, label: "about 90 to 95 percent" },
] as const;

export const SUCCESS_BY_ROUTE_RANGES = [
  { route: "Lemosho", label: "about 90 percent on 8 days" },
  { route: "Machame", label: "about 85 percent on 7 to 8 days" },
  { route: "Rongai", label: "about 85 percent on 7 to 8 days" },
  { route: "Northern Circuit", label: "about 90 to 95 percent on 9 days" },
  { route: "Marangu", label: "about 65 percent on 5 to 6 days" },
  { route: "Umbwe", label: "not enough reliable data" },
] as const; // TODO(CONFIRM): these are the commonly quoted figures; if you cannot defend one, show "varies" instead.

export const FAILURE_CAUSES = [
  "Altitude illness",
  "Too little acclimatisation time",
  "Fatigue and a hard descent",
  "Cold, wind and weather",
  "Equipment and hydration problems",
  "Late or unclear decisions",
] as const;

export const ODDS_LEVERS = [
  { id: "days", label: "Choose 8 or more days" },
  { id: "route", label: "Choose a route with climb-high, sleep-low days" },
  { id: "pre", label: "Spend time at altitude beforehand, for example on Mount Meru" },
  { id: "train", label: "Train for several hours of walking, day after day" },
  { id: "pace", label: "Walk slowly from the first step" },
  { id: "drink", label: "Drink and eat steadily, even without appetite" },
  { id: "gear", label: "Bring warm, tested clothing and boots you have broken in" },
  { id: "honest", label: "Tell your guide about every symptom" },
  { id: "doctor", label: "See your doctor and arrive a day early" },
] as const;

export const OUR_SUMMIT_RECORD: null | {
  period: string;
  climbers: number;
  reachedUhuru: number;
  reachedRim: number;
  method: string;
} = null; // TODO(REPLACE): only fill with real, countable figures from our own climb records, with the period and method. While null, no record is shown anywhere.
