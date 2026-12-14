// Per-class feedback disappears seven days after it was written, for everyone (requirements 3.5, P1).
export const FEEDBACK_LIFETIME_DAYS = 7;

const DAY_MS = 24 * 60 * 60 * 1000;
const LIFETIME_MS = FEEDBACK_LIFETIME_DAYS * DAY_MS;

export const FEEDBACK_KINDS = ['positive', 'improve'] as const;
export type FeedbackKind = (typeof FEEDBACK_KINDS)[number];

export const FEEDBACK_KIND_LABELS: Record<FeedbackKind, string> = {
  positive: 'Mandou bem',
  improve: 'Para melhorar',
};

/** Feedback written before this instant has expired. */
export function feedbackCutoff(now: Date): Date {
  return new Date(now.getTime() - LIFETIME_MS);
}

export function isFeedbackVisible(writtenAt: Date, now: Date): boolean {
  return writtenAt > feedbackCutoff(now);
}

export function feedbackDaysLeft(writtenAt: Date, now: Date): number {
  return Math.max(0, Math.ceil((writtenAt.getTime() + LIFETIME_MS - now.getTime()) / DAY_MS));
}

export function describeExpiry(writtenAt: Date, now: Date): string {
  const days = feedbackDaysLeft(writtenAt, now);
  return `Some em ${days} ${days === 1 ? 'dia' : 'dias'}.`;
}
