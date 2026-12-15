import { describe, expect, it } from 'vitest';
import { canManage } from './roles';

describe('canManage', () => {
  it('lets teachers and admins manage, but not instructors', () => {
    expect(canManage('teacher')).toBe(true);
    expect(canManage('admin')).toBe(true);
    expect(canManage('instructor')).toBe(false);
  });
});
