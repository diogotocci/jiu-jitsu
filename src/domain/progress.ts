import { BELTS } from './belts';

// Progress bar toward the next degree (requirements 3.8).

/** Minimum classes for each adult belt; each of its four degrees needs a quarter. Kids have a goal per degree. */
export type ProgressRules = {
  classesPerBelt: { white: number; blue: number; purple: number; brown: number };
  kidsClassesPerDegree: number;
};

export const DEFAULT_PROGRESS_RULES: ProgressRules = {
  classesPerBelt: { white: 80, blue: 200, purple: 200, brown: 200 },
  kidsClassesPerDegree: 15,
};

// Two weeks in a row without training take away one class, again for every further two weeks (P2).
export const INACTIVITY_PERIOD_DAYS = 14;

// IBJJF kids belts go up to 15 years old.
const ADULT_AGE = 16;

const DAY_MS = 24 * 60 * 60 * 1000;

export function isKid(birthDate: string | null, today: string): boolean {
  if (!birthDate) return false;
  const [year, month, day] = birthDate.split('-').map(Number);
  const sixteenthBirthday = `${year + ADULT_AGE}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return today < sixteenthBirthday;
}

export function classesPerDegree(belt: string, rules: ProgressRules, options: { isKid?: boolean } = {}): number | null {
  const isKidsBelt = BELTS.some((candidate) => candidate.id === belt && candidate.group === 'kids');
  if (isKidsBelt || options.isKid) return rules.kidsClassesPerDegree;
  if (belt in rules.classesPerBelt) return Math.ceil(rules.classesPerBelt[belt as keyof ProgressRules['classesPerBelt']] / 4);
  return null;
}

export function inactivityPenalty(lastTrainingDate: string, today: string): number {
  const days = Math.round((Date.parse(today) - Date.parse(lastTrainingDate)) / DAY_MS);
  return Math.max(0, Math.floor(days / INACTIVITY_PERIOD_DAYS));
}

export type ProgressInput = {
  belt: string;
  isKid: boolean;
  attendedInDegree: number;
  /** Last class attended, or the start of the degree when there is none since then. */
  lastTrainingDate: string;
  today: string;
  /** Classes added (bonus) or removed by the teacher. */
  adjustment: number;
  /** While the teacher keeps the bar locked, it cannot pass this value. */
  lockedPercent: number | null;
  rules: ProgressRules;
  /** Injury pause: while set, the bar does not drop for inactivity. */
  pausedSince?: string | null;
  /** Day the last pause ended; inactivity counts again only from then. */
  resumedOn?: string | null;
};

export function computeProgress(input: ProgressInput) {
  const goal = classesPerDegree(input.belt, input.rules, { isKid: input.isKid });
  if (!goal) return null;
  const lastActive = input.resumedOn && input.resumedOn > input.lastTrainingDate ? input.resumedOn : input.lastTrainingDate;
  const penalty = input.pausedSince ? 0 : inactivityPenalty(lastActive, input.today);
  const classes = input.attendedInDegree + input.adjustment - penalty;
  let percent = Math.min(100, Math.max(0, Math.round((classes / goal) * 100)));
  if (input.lockedPercent !== null) percent = Math.min(percent, input.lockedPercent);
  return { percent, goal, isReady: percent >= 100 };
}
