import { describe, expect, it } from 'vitest';
import { staff } from '../db/schema';
import { createTestDb } from './test-db';
import { findStaffByEmail, isUuid } from './viewer';

describe('findStaffByEmail', () => {
  it('recognizes staff regardless of e-mail case and spaces', async () => {
    const { db, academyId } = await createTestDb();
    await db.insert(staff).values({ academyId, email: 'prof@example.com', name: 'Prof', role: 'teacher' });
    expect((await findStaffByEmail(db, ' Prof@Example.com '))?.name).toBe('Prof');
  });

  it('does not recognize e-mails outside the staff list', async () => {
    const { db } = await createTestDb();
    expect(await findStaffByEmail(db, 'stranger@example.com')).toBeNull();
  });
});

describe('isUuid', () => {
  it('accepts UUIDs and rejects anything else from the URL', () => {
    expect(isUuid('3076a53f-fe86-4750-9111-749915b4321a')).toBe(true);
    expect(isUuid("1' or '1'='1")).toBe(false);
  });
});
