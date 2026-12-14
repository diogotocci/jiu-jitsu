import { addDays } from './dates';

// Teachers can record attendance up to seven days after the class (requirements 3.4, P1b).
export const ATTENDANCE_WINDOW_DAYS = 7;

export function canRecordAttendance(classDate: string, today: string): boolean {
  return classDate <= today && classDate >= addDays(today, -ATTENDANCE_WINDOW_DAYS);
}

/** Dates whose classes can still get attendance, newest first. */
export function recordableDates(today: string): string[] {
  return Array.from({ length: ATTENDANCE_WINDOW_DAYS + 1 }, (_, index) => addDays(today, -index));
}
