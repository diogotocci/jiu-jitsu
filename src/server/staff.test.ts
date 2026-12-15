import { describe, expect, it } from 'vitest';
import { session, user } from '../db/schema';
import { addStaffMember, listStaff, removeStaffMember, staffInput } from './staff';
import { createTestDb } from './test-db';

const monitor = staffInput.parse({ name: 'Monitor Teste', email: ' Monitor@Example.com', role: 'instructor' });

describe('staff', () => {
  it('adds a member with a normalized e-mail and refuses the same e-mail twice', async () => {
    const { db, academyId } = await createTestDb();
    expect(await addStaffMember(db, { academyId, input: monitor })).toBe('created');
    expect(await addStaffMember(db, { academyId, input: monitor })).toBe('duplicate');
    expect((await listStaff(db, academyId)).map((member) => [member.email, member.role])).toEqual([['monitor@example.com', 'instructor']]);
  });

  it('removes a member together with their sign-in account and sessions', async () => {
    const { db, academyId } = await createTestDb();
    await addStaffMember(db, { academyId, input: monitor });
    await db.insert(user).values({ id: 'user-1', name: 'Monitor', email: 'monitor@example.com' });
    await db.insert(session).values({ id: 'session-1', token: 'token-1', userId: 'user-1', expiresAt: new Date(Date.now() + 60_000) });
    const [member] = await listStaff(db, academyId);
    expect(await removeStaffMember(db, { academyId, staffId: member.id })).toBe(true);
    expect(await listStaff(db, academyId)).toEqual([]);
    expect(await db.select().from(session)).toEqual([]);
  });
});
