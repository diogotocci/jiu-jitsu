import { describe, expect, it } from 'vitest';
import { birthdayInNextDays, daysWithoutTraining, isMissing, whatsappLink } from './engagement';

describe('missing students', () => {
  it('counts days since the last class, or since sign-up when there is none', () => {
    expect(daysWithoutTraining({ lastClass: '2026-12-01', since: '2026-01-01', today: '2026-12-15' })).toBe(14);
    expect(daysWithoutTraining({ lastClass: null, since: '2026-12-10', today: '2026-12-15' })).toBe(5);
  });

  it('flags a week or more without training', () => {
    expect(isMissing(6)).toBe(false);
    expect(isMissing(7)).toBe(true);
  });
});

describe('birthdayInNextDays', () => {
  it('finds birthdays from today to the next days, across the new year', () => {
    expect(birthdayInNextDays('1990-12-15', '2026-12-15', 7)).toBe(0);
    expect(birthdayInNextDays('2010-12-20', '2026-12-15', 7)).toBe(5);
    expect(birthdayInNextDays('2000-01-02', '2026-12-29', 7)).toBe(4);
    expect(birthdayInNextDays('2000-01-30', '2026-12-29', 7)).toBeNull();
    expect(birthdayInNextDays(null, '2026-12-29', 7)).toBeNull();
  });
});

describe('whatsappLink', () => {
  it('adds the Brazil code to local numbers and encodes the message', () => {
    expect(whatsappLink('(21) 99999-0000', 'Oi Rafa')).toBe('https://wa.me/5521999990000?text=Oi%20Rafa');
    expect(whatsappLink('+55 21 99999-0000', 'Oi')).toBe('https://wa.me/5521999990000?text=Oi');
    expect(whatsappLink('', 'Oi')).toBeNull();
    expect(whatsappLink(null, 'Oi')).toBeNull();
  });
});
