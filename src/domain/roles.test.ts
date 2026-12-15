import { describe, expect, it } from 'vitest';
import { canEditHealth } from './roles';

describe('canEditHealth', () => {
  it('lets teachers and admins edit health data, but not instructors', () => {
    expect(canEditHealth('teacher')).toBe(true);
    expect(canEditHealth('admin')).toBe(true);
    expect(canEditHealth('instructor')).toBe(false);
  });
});
