export type TrainingPhase = {
  weeks: string;
  phase: string;
  longHike: string;
  cardio: string;
  strength: string;
  pack: string;
  focus: string;
};

export const TRAINING_PHASES: TrainingPhase[] = [
  {
    weeks: "1 to 3",
    phase: "Base",
    longHike: "2 to 3 hours on trails or hills",
    cardio: "3 sessions of 30 to 40 minutes (brisk walking, cycling or swimming)",
    strength: "2 sessions of about 20 minutes",
    pack: "2 to 4 kg",
    focus: "Build the habit and get your boots on.",
  },
  {
    weeks: "4 to 6",
    phase: "Build",
    longHike: "3 to 4 hours with some climbing",
    cardio: "3 sessions of 40 to 50 minutes, one on stairs or an incline",
    strength: "2 sessions of about 30 minutes",
    pack: "4 to 7 kg",
    focus: "Add hills and start training with a pack.",
  },
  {
    weeks: "7 to 9",
    phase: "Peak build",
    longHike: "5 to 6 hours, including one weekend with two days in a row",
    cardio: "3 sessions of 45 to 60 minutes, two of them on hills or stairs",
    strength: "2 sessions of 30 to 40 minutes",
    pack: "about 7 kg, in your climbing boots",
    focus: "Long days on your feet in the boots and socks you will climb in.",
  },
  {
    weeks: "10 to 11",
    phase: "Peak",
    longHike: "6 to 7 hours on consecutive days, as hilly as you can find",
    cardio: "3 sessions of about 45 minutes",
    strength: "2 lighter sessions of about 30 minutes",
    pack: "7 to 9 kg",
    focus: "Practise tired legs and long descents.",
  },
  {
    weeks: "12",
    phase: "Taper",
    longHike: "One easy walk of 2 to 3 hours",
    cardio: "2 easy sessions of about 30 minutes",
    strength: "None",
    pack: "Light",
    focus: "Rest, pack, sleep well and trust your training.",
  },
];

export const STRENGTH_MOVES = [
  { name: "Step-ups with your daypack", dose: "3 sets of 10 to 15 each leg", howTo: "Use a stable step and move with control, keeping your whole foot supported." },
  { name: "Squats and reverse lunges", dose: "3 sets of 10 to 15", howTo: "Use a comfortable range and keep each repetition steady." },
  { name: "Single-leg deadlifts", dose: "2 to 3 sets of 10 each leg", howTo: "Use a light load or no load and focus on balance and control." },
  { name: "Calf raises", dose: "3 sets of 15", howTo: "Rise and lower slowly, using support if you need it for balance." },
  { name: "Planks and side planks", dose: "3 holds of 30 to 60 seconds", howTo: "Keep the hold comfortable and stop if your form breaks down." },
  { name: "Slow step-downs (downhill control)", dose: "3 sets of 10 each leg", howTo: "Lower slowly from a low step to practice controlled downhill movement." },
];
