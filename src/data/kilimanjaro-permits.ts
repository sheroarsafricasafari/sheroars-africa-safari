import { VISITOR_INSURANCE_COPY } from "@/data/zanzibar";

export const PERMITS_LAST_CHECKED = "2026-11";

export const PARK_FEES = {
  conservationPerDay: 82.6,
  campingPerNight: 59.0,
  hutPerNight: 70.8,
  rescue: 23.6,
  vatPercent: 18,
  preVat: { conservationPerDay: 70, campingPerNight: 50, hutPerNight: 60, rescue: 20 },
} as const;

export const VISA_TYPES = [
  { id: "single", name: "Ordinary single-entry visa", fee: "$50", for: "Most nationalities", note: "Valid up to 90 days." },
  { id: "multi", name: "Multiple-entry visa", fee: "$100", for: "US citizens", note: "Valid for one year." },
  { id: "transit", name: "Transit visa", fee: "$30", for: "Travellers passing through", note: "Valid for 14 days." },
  { id: "referral", name: "Referral visa", fee: "$50", for: "Nationalities on the referral list", note: "Needs advance clearance; apply at least two months ahead." },
] as const;

export const ENTRY_CHECKLIST = [
  "Passport valid for at least 6 months after your arrival date, with a blank page",
  "Visa grant notice printed (or a visa on arrival plan with USD cash in recent notes)",
  "Return or onward ticket",
  "Yellow fever certificate if you arrive from or transit through a risk country",
  "Travel insurance covering trekking to 6,000 m and helicopter evacuation",
  VISITOR_INSURANCE_COPY,
  "Address of your first hotel for the arrival card",
  "Copies of passport and insurance, kept separately",
  "Some US dollars in recent, undamaged notes for tips and visa on arrival",
] as const;

export const OFFICIAL_IMMIGRATION_URL = "https://www.immigration.go.tz";
