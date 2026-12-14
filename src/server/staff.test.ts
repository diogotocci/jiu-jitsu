import { describe, expect, it } from 'vitest';
import { createAuth } from '../lib/create-auth';
import { addStaffMember, listStaff, removeStaffMember, setStaffPassword, staffInput } from './staff';
import { createTestDb } from './test-db';

async function setup() {
  const { db, academyId } = await createTestDb();
  const auth = createAuth(db);
  const signIn = (email: string, password: string) =>
    auth.api.signInEmail({ body: { email, password } }).then(
      () => true,
      () => false,
    );
  return { db, academyId, auth, signIn };
}

describe('staff accounts', () => {
  it('creates an instructor who can sign in with the password the teacher chose', async () => {
    const { db, academyId, auth, signIn } = await setup();
    const result = await addStaffMember(db, auth, {
      academyId,
      input: staffInput.parse({ name: 'Monitor Teste', email: ' Monitor@Example.com', role: 'instructor', password: 'senha-inicial-1' }),
    });
    expect(result).toBe('created');
    expect((await listStaff(db, academyId)).map((member) => [member.email, member.role])).toEqual([['monitor@example.com', 'instructor']]);
    expect(await signIn('monitor@example.com', 'senha-inicial-1')).toBe(true);
  });

  it('refuses an e-mail that is already on the team', async () => {
    const { db, academyId, auth } = await setup();
    const input = { name: 'Monitor', email: 'monitor@example.com', role: 'instructor' as const, password: 'senha-inicial-1' };
    await addStaffMember(db, auth, { academyId, input });
    expect(await addStaffMember(db, auth, { academyId, input })).toBe('duplicate');
  });

  it('resets a password so the old one stops working', async () => {
    const { db, academyId, auth, signIn } = await setup();
    await addStaffMember(db, auth, {
      academyId,
      input: { name: 'Monitor', email: 'monitor@example.com', role: 'instructor', password: 'senha-inicial-1' },
    });
    const [member] = await listStaff(db, academyId);
    expect(await setStaffPassword(db, auth, { academyId, staffId: member.id, password: 'senha-nova-123' })).toBe(true);
    expect(await signIn('monitor@example.com', 'senha-inicial-1')).toBe(false);
    expect(await signIn('monitor@example.com', 'senha-nova-123')).toBe(true);
  });

  it('removes a member and their account', async () => {
    const { db, academyId, auth, signIn } = await setup();
    await addStaffMember(db, auth, {
      academyId,
      input: { name: 'Monitor', email: 'monitor@example.com', role: 'instructor', password: 'senha-inicial-1' },
    });
    const [member] = await listStaff(db, academyId);
    expect(await removeStaffMember(db, { academyId, staffId: member.id })).toBe(true);
    expect(await listStaff(db, academyId)).toEqual([]);
    expect(await signIn('monitor@example.com', 'senha-inicial-1')).toBe(false);
  });
});
