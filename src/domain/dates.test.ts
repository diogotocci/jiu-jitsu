import { describe, expect, it } from 'vitest';
import { addDays, dateInTimeZone, weekdayOf } from './dates';

describe('dateInTimeZone', () => {
  it('returns the local calendar date in Sao Paulo, not the UTC date', () => {
    expect(dateInTimeZone(new Date('2026-12-15T01:30:00Z'))).toBe('2026-12-14');
    expect(dateInTimeZone(new Date('2026-12-15T03:30:00Z'))).toBe('2026-12-15');
  });
});

describe('addDays', () => {
  it('moves across month and year boundaries', () => {
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
    expect(addDays('2027-03-01', -1)).toBe('2027-02-28');
  });
});

describe('weekdayOf', () => {
  it('returns 0 for Sunday and 1 for Monday', () => {
    expect(weekdayOf('2026-12-13')).toBe(0);
    expect(weekdayOf('2026-12-14')).toBe(1);
  });
});
