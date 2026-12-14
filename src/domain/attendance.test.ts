import { describe, expect, it } from 'vitest';
import { canRecordAttendance, recordableDates } from './attendance';

describe('canRecordAttendance', () => {
  it('accepts classes from today back to seven days ago', () => {
    expect(canRecordAttendance('2026-12-14', '2026-12-14')).toBe(true);
    expect(canRecordAttendance('2026-12-07', '2026-12-14')).toBe(true);
  });

  it('rejects classes older than seven days or in the future', () => {
    expect(canRecordAttendance('2026-12-06', '2026-12-14')).toBe(false);
    expect(canRecordAttendance('2026-12-15', '2026-12-14')).toBe(false);
  });
});

describe('recordableDates', () => {
  it('lists today first and then the seven previous days', () => {
    const dates = recordableDates('2026-12-14');
    expect(dates).toHaveLength(8);
    expect(dates[0]).toBe('2026-12-14');
    expect(dates[7]).toBe('2026-12-07');
  });
});
