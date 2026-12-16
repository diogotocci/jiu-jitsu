const DAY_MS = 86_400_000;

/** A student is "sumido" after a week without training (requirements 6.8, 13.1). */
export const MISSING_AFTER_DAYS = 7;

const daysBetween = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS);

/** Days since the last class, or since the student was registered when they never came. */
export function daysWithoutTraining({ lastClass, since, today }: { lastClass: string | null; since: string; today: string }): number {
  return Math.max(0, daysBetween(lastClass ?? since, today));
}

export function isMissing(days: number): boolean {
  return days >= MISSING_AFTER_DAYS;
}

/** How many days until the next birthday, when it falls within `days` from today (0 is today); otherwise null. */
export function birthdayInNextDays(birthDate: string | null, today: string, days: number): number | null {
  if (!birthDate) return null;
  const year = Number(today.slice(0, 4));
  for (const candidateYear of [year, year + 1]) {
    const diff = daysBetween(today, `${candidateYear}${birthDate.slice(4)}`);
    if (diff >= 0) return diff < days ? diff : null;
  }
  return null;
}

/** wa.me link with a prefilled message. Numbers without a country code are taken as Brazilian. */
export function whatsappLink(phone: string | null, message: string): string | null {
  const digits = (phone ?? '').replace(/\D/g, '');
  if (digits.length < 10) return null;
  const international = digits.startsWith('55') && digits.length >= 12 ? digits : `55${digits}`;
  return `https://wa.me/${international}?text=${encodeURIComponent(message)}`;
}
