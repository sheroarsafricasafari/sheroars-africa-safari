export type SummitTimelineEntry = {
  time: string;
  title: string;
  place: string;
  note: string;
  altitudeM: number;
};

export const SUMMIT_TIMELINE: SummitTimelineEntry[] = [
  { time: "15:00", title: "Arrive at high camp", place: "Barafu Camp, about 4,673 m", note: "Rest, drink, eat. Your guide briefs you and checks your kit.", altitudeM: 4673 },
  { time: "17:00", title: "Early dinner and sleep", place: "Barafu Camp", note: "Many people do not sleep much. Lying down in your bag still helps.", altitudeM: 4673 },
  { time: "23:30", title: "Wake-up", place: "Barafu Camp", note: "Hot tea and biscuits. Put on every layer in the right order.", altitudeM: 4673 },
  { time: "00:00", title: "Set off by headtorch", place: "Barafu Camp", note: "A slow, single-file line of lights on loose scree switchbacks.", altitudeM: 4673 },
  { time: "03:00", title: "The coldest, hardest hours", place: "Between Barafu and the crater rim", note: "Short stops only. Drink, eat a little and keep moving at your guide's pace.", altitudeM: 5200 },
  { time: "05:30", title: "Stella Point", place: "Crater rim, about 5,756 m", note: "You reach the rim around sunrise. The light returns and so does the energy.", altitudeM: 5756 },
  { time: "06:30", title: "Uhuru Peak", place: "Summit, 5,895 m", note: "Photographs, hugs and a few minutes at the top, then back down.", altitudeM: 5895 },
  { time: "08:00", title: "Descent to high camp", place: "Barafu Camp", note: "Rest, a hot brunch and a change of layers.", altitudeM: 4673 },
  { time: "10:30", title: "Continue down", place: "Towards Mweka Camp", note: "The air thickens with every step.", altitudeM: 3900 },
  { time: "15:00", title: "Arrive at Mweka Camp", place: "About 3,100 m", note: "Rest. Dinner and celebration at about 18:00.", altitudeM: 3100 },
];

export const SUMMIT_TIMELINE_MINUTES = SUMMIT_TIMELINE.reduce<number[]>((minutes, entry) => {
  const [hours, mins] = entry.time.split(":").map(Number);
  const clockMinutes = hours * 60 + mins;
  const previous = minutes[minutes.length - 1] ?? -1;
  minutes.push(clockMinutes < previous ? clockMinutes + 1440 : clockMinutes);
  return minutes;
}, []);

export const SUMMIT_CHECKLIST = [
  "Layers laid out in the right order",
  "Headlamp tested with spare batteries",
  "Water insulated",
  "Snacks in a pocket",
  "Phone and camera batteries kept warm",
  "Gaiters on",
  "Poles adjusted",
  "Toilet visit before setting off",
  "Early rest, even if sleep does not come",
  "Hand warmers packed",
  "Sunglasses in a pocket for sunrise",
  "Tell your guide how you feel",
];
