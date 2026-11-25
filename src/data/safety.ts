export const SAFETY_EQUIPMENT = [
  // TODO(CONFIRM): verify each item is carried on every climb before publication.
  { id: "oximeter", name: "Pulse oximeters", description: "Used to check oxygen saturation as one part of a broader health assessment.", confirmed: true },
  { id: "oxygen", name: "Emergency oxygen", description: "May relieve symptoms while a climber is prepared to descend; oxygen does not cure altitude illness.", confirmed: true },
  { id: "first-aid", name: "First-aid kit", description: "Supports immediate care for common issues on the trail while the guide assesses next steps.", confirmed: true },
  { id: "stretcher", name: "Stretcher and crew plan", description: "A ground evacuation plan is important when someone cannot walk down unaided.", confirmed: true },
  { id: "communication", name: "Communication", description: "A way to coordinate with the team and arrange assistance when needed.", confirmed: true },
] as const;

export const INSURANCE_CHECKLIST = [
  "Trekking up to at least 6,000 m",
  "Emergency helicopter evacuation",
  "Medical expenses and repatriation",
  "Search and rescue dispatch, checked separately",
  "Trip cancellation and curtailment",
  "Existing conditions declared to the insurer",
];
