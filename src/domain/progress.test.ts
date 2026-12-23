import { describe, expect, it } from 'vitest';
import { adjustmentForPercent, classesPerDegree, computeProgress, DEFAULT_PROGRESS_RULES, inactivityPenalty, isKid } from './progress';

const rules = DEFAULT_PROGRESS_RULES;

describe('classesPerDegree', () => {
  it('splits the minimum classes of an adult belt across its four degrees', () => {
    expect(classesPerDegree('white', rules)).toBe(20);
    expect(classesPerDegree('blue', rules)).toBe(50);
  });

  it('uses the kids goal for every kids belt and has no goal for black belt', () => {
    expect(classesPerDegree('grey-white', rules)).toBe(15);
    expect(classesPerDegree('white', rules, { isKid: true })).toBe(15);
    expect(classesPerDegree('black', rules)).toBeNull();
  });
});

describe('inactivityPenalty', () => {
  it('takes one class for every full two weeks without training', () => {
    expect(inactivityPenalty('2026-12-01', '2026-12-14')).toBe(0);
    expect(inactivityPenalty('2026-12-01', '2026-12-15')).toBe(1);
    expect(inactivityPenalty('2026-11-01', '2026-12-14')).toBe(3);
  });
});

describe('computeProgress', () => {
  const base = {
    belt: 'blue',
    isKid: false,
    attendedInDegree: 25,
    lastTrainingDate: '2026-12-14',
    today: '2026-12-14',
    adjustment: 0,
    lockedPercent: null,
    rules,
  };

  it('shows 50% for 25 of 50 classes in a blue belt degree', () => {
    expect(computeProgress(base)).toEqual({ percent: 50, goal: 50, isReady: false });
  });

  it('adds the teacher bonus and removes the inactivity penalty', () => {
    expect(computeProgress({ ...base, adjustment: 5, lastTrainingDate: '2026-11-15' })?.percent).toBe(56);
  });

  it('never goes below 0% or above 100%', () => {
    expect(computeProgress({ ...base, adjustment: -40 })?.percent).toBe(0);
    expect(computeProgress({ ...base, attendedInDegree: 80 })).toEqual({ percent: 100, goal: 50, isReady: true });
  });

  it('does not go past the locked value while the bar is locked', () => {
    expect(computeProgress({ ...base, attendedInDegree: 60, lockedPercent: 70 })).toEqual({ percent: 70, goal: 50, isReady: false });
    expect(computeProgress({ ...base, lockedPercent: 70 })?.percent).toBe(50);
  });

  it('returns null when the belt has no goal', () => {
    expect(computeProgress({ ...base, belt: 'black' })).toBeNull();
  });
});

describe('isKid', () => {
  it('treats students under 16 as kids and unknown birth dates as adults', () => {
    expect(isKid('2015-03-10', '2026-12-14')).toBe(true);
    expect(isKid('2010-12-14', '2026-12-14')).toBe(false);
    expect(isKid('2010-12-15', '2026-12-14')).toBe(true);
    expect(isKid(null, '2026-12-14')).toBe(false);
  });
});

describe('injury pause', () => {
  const base = {
    belt: 'blue',
    isKid: false,
    attendedInDegree: 25,
    lastTrainingDate: '2026-09-01',
    today: '2026-12-14',
    adjustment: 0,
    lockedPercent: null,
    rules,
  };

  it('stops the inactivity penalty while the student is paused', () => {
    expect(computeProgress({ ...base, pausedSince: null, resumedOn: null })?.percent).toBe(36);
    expect(computeProgress({ ...base, pausedSince: '2026-09-10', resumedOn: null })?.percent).toBe(50);
  });

  it('counts inactivity again only from the day the pause ended', () => {
    expect(computeProgress({ ...base, pausedSince: null, resumedOn: '2026-11-30' })?.percent).toBe(48);
  });
});

describe('adjustmentForPercent', () => {
  const base = {
    belt: 'blue',
    isKid: false,
    attendedInDegree: 25,
    lastTrainingDate: '2026-12-14',
    today: '2026-12-14',
    adjustment: 0,
    lockedPercent: null,
    rules,
  };

  it('turns the percentage the teacher dragged to into bonus classes', () => {
    expect(adjustmentForPercent(base, 70)).toEqual({ adjustment: 10, lockedPercent: null });
    expect(adjustmentForPercent({ ...base, adjustment: 4 }, 50)).toEqual({ adjustment: 0, lockedPercent: null });
    expect(adjustmentForPercent(base, 0)).toEqual({ adjustment: -25, lockedPercent: null });
  });

  it('accounts for the inactivity drop so the bar lands where it was dragged', () => {
    const input = { ...base, lastTrainingDate: '2026-11-15' };
    const { adjustment } = adjustmentForPercent(input, 50)!;
    expect(computeProgress({ ...input, adjustment })?.percent).toBe(50);
  });

  it('moves the lock along with the bar', () => {
    expect(adjustmentForPercent({ ...base, lockedPercent: 50 }, 80)).toEqual({ adjustment: 15, lockedPercent: 80 });
  });

  it('keeps the target between 0 and 100', () => {
    expect(adjustmentForPercent(base, 140)).toEqual({ adjustment: 25, lockedPercent: null });
  });
});
