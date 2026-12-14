import { describe, expect, it } from 'vitest';
import { describeExpiry, feedbackCutoff, feedbackDaysLeft, isFeedbackVisible } from './feedback';

const writtenAt = new Date('2026-12-14T12:00:00Z');

describe('isFeedbackVisible', () => {
  it('shows feedback during the seven days after it was written', () => {
    expect(isFeedbackVisible(writtenAt, new Date('2026-12-21T11:59:00Z'))).toBe(true);
  });

  it('hides feedback once seven days have passed', () => {
    expect(isFeedbackVisible(writtenAt, new Date('2026-12-21T12:00:00Z'))).toBe(false);
  });
});

describe('feedbackCutoff', () => {
  it('is seven days before now', () => {
    expect(feedbackCutoff(new Date('2026-12-21T12:00:00Z')).toISOString()).toBe(writtenAt.toISOString());
  });
});

describe('feedbackDaysLeft', () => {
  it('counts whole days left, rounding up, never below zero', () => {
    expect(feedbackDaysLeft(writtenAt, new Date('2026-12-14T13:00:00Z'))).toBe(7);
    expect(feedbackDaysLeft(writtenAt, new Date('2026-12-20T13:00:00Z'))).toBe(1);
    expect(feedbackDaysLeft(writtenAt, new Date('2026-12-30T00:00:00Z'))).toBe(0);
  });
});

describe('describeExpiry', () => {
  it('uses singular and plural in Portuguese', () => {
    expect(describeExpiry(writtenAt, new Date('2026-12-20T13:00:00Z'))).toBe('Some em 1 dia.');
    expect(describeExpiry(writtenAt, new Date('2026-12-14T13:00:00Z'))).toBe('Some em 7 dias.');
  });
});
