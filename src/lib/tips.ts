export type TipTier = "midRange" | "luxury";

export type TipRole =
  | "leadGuides"
  | "assistantGuides"
  | "cooks"
  | "porters"
  | "waiters"
  | "summitPorters"
  | "toiletPorters";

export type TipCrewCounts = Record<TipRole, number>;

export type TipRoleRate = {
  role: TipRole;
  label: string;
  people: number;
  lowPerDay: number;
  highPerDay: number;
  extra: boolean;
};

export type TipEstimate = {
  lowTotal: number;
  highTotal: number;
  perClimberLow: number;
  perClimberHigh: number;
  roles: TipRoleRate[];
};

export const TIP_RATES: Record<TipRole, { label: string; low: number; high: number; extra: boolean }> = {
  leadGuides: { label: "Lead guides", low: 20, high: 25, extra: false },
  assistantGuides: { label: "Assistant guides", low: 12, high: 20, extra: false },
  cooks: { label: "Cooks", low: 12, high: 15, extra: false },
  porters: { label: "Porters", low: 6, high: 10, extra: false },
  waiters: { label: "Waiters", low: 7.2, high: 12, extra: true },
  summitPorters: { label: "Summit porters", low: 7.2, high: 12, extra: true },
  toiletPorters: { label: "Toilet porters", low: 7.2, high: 12, extra: true },
};

// TODO(CONFIRM): additional service roles use the porter guideline plus 20 percent until owner-provided rates are available.
export function rolesFor(tier: TipTier, climbers: number): TipCrewCounts {
  if (!Number.isInteger(climbers) || climbers < 1) {
    throw new RangeError("Crew estimates require at least one whole climber.");
  }
  const guides = tier === "midRange"
    ? 1 + (climbers >= 4 ? 1 : 0)
    : Math.max(2, Math.ceil(climbers / 2));
  return {
    leadGuides: 1,
    assistantGuides: guides - 1,
    cooks: tier === "midRange" && climbers >= 4 ? 2 : 1,
    porters: tier === "midRange" ? climbers * 3 : climbers * 4 + 2,
    waiters: tier === "luxury" ? 1 : 0,
    summitPorters: 0,
    toiletPorters: 0,
  };
}

export function calculateCrewTips(days: number, climbers: number, crew: Partial<TipCrewCounts>): TipEstimate {
  const counts = {
    leadGuides: crew.leadGuides ?? 0,
    assistantGuides: crew.assistantGuides ?? 0,
    cooks: crew.cooks ?? 0,
    porters: crew.porters ?? 0,
    waiters: crew.waiters ?? 0,
    summitPorters: crew.summitPorters ?? 0,
    toiletPorters: crew.toiletPorters ?? 0,
  };
  const inputs = [days, climbers, ...Object.values(counts)];
  if (inputs.some((value) => !Number.isInteger(value) || value < 0) || days < 1 || climbers < 1) {
    throw new RangeError("Tip estimates require positive whole days and climbers, with non-negative whole crew counts.");
  }

  const roles = (Object.keys(TIP_RATES) as TipRole[]).map((role) => ({
    role,
    label: TIP_RATES[role].label,
    people: counts[role],
    lowPerDay: TIP_RATES[role].low,
    highPerDay: TIP_RATES[role].high,
    extra: TIP_RATES[role].extra,
  }));
  const lowTotal = roles.reduce((total, role) => total + role.people * role.lowPerDay * days, 0);
  const highTotal = roles.reduce((total, role) => total + role.people * role.highPerDay * days, 0);

  return {
    lowTotal,
    highTotal,
    perClimberLow: lowTotal / climbers,
    perClimberHigh: highTotal / climbers,
    roles,
  };
}
