import { describe, expect, it } from 'vitest';
import { staff, students } from '../db/schema';
import {
  approveStudent,
  canCreateAccount,
  findAcademyByInvite,
  getInviteCode,
  rejectStudent,
  requestToJoin,
  rotateInviteCode,
  selfSignupInput,
} from './invites';
import { listStudents } from './students';
import { createTestDb, insertStudent } from './test-db';
import { findViewerByEmail } from './viewer';

const form = {
  name: 'Aluno Novo',
  nickname: '',
  birthDate: '2000-05-10',
  phone: '21 99999-0000',
  emergencyContact: 'Mãe, 21 98888-0000',
  healthNotes: 'Nenhuma',
  healthPlan: '',
  guardianName: '',
  weightKg: '78',
  academyStartDate: '',
  bjjStartDate: '2024-02-01',
  previousAcademy: '',
  goal: '',
  trainingsPerWeek: '3',
  belt: 'blue',
  degree: '2',
  degreeSince: '2026-03-01',
  cameFromOtherAcademy: true,
};

describe('invite link', () => {
  it('keeps one code per academy until it is rotated', async () => {
    const { db, academyId } = await createTestDb();
    const code = await getInviteCode(db, academyId);
    expect(await getInviteCode(db, academyId)).toBe(code);
    expect((await findAcademyByInvite(db, code))?.id).toBe(academyId);

    const next = await rotateInviteCode(db, academyId);
    expect(next).not.toBe(code);
    expect(await findAcademyByInvite(db, code)).toBeNull();
    expect(await findAcademyByInvite(db, 'not-a-code')).toBeNull();
  });

  it('requires every field of the self signup form except the nickname and health', () => {
    expect(selfSignupInput.safeParse({ ...form, nickname: '', healthNotes: '' }).success).toBe(true);
    for (const field of ['name', 'birthDate', 'phone', 'emergencyContact', 'degreeSince'] as const) {
      expect(selfSignupInput.safeParse({ ...form, [field]: '' }).success, field).toBe(false);
    }
  });

  it('creates a pending student that only becomes active when approved', async () => {
    const { db, academyId } = await createTestDb();
    const code = await getInviteCode(db, academyId);
    const input = selfSignupInput.parse(form);

    expect(await requestToJoin(db, { code, email: 'Novo@Example.com', input })).toBe('requested');
    expect(await requestToJoin(db, { code, email: 'novo@example.com', input })).toBe('already-registered');
    expect(await requestToJoin(db, { code: 'wrong', email: 'outro@example.com', input })).toBe('invalid-code');

    expect((await findViewerByEmail(db, 'novo@example.com')).kind).toBe('pending');
    expect(await listStudents(db, { academyId, archived: false })).toHaveLength(0);
    const pending = await listStudents(db, { academyId, archived: false, pending: true });
    expect(pending.map((student) => [student.email, student.belt, student.degree])).toEqual([['novo@example.com', 'blue', 2]]);

    await approveStudent(db, academyId, pending[0].id);
    expect((await findViewerByEmail(db, 'novo@example.com')).kind).toBe('student');
    expect(await listStudents(db, { academyId, archived: false })).toHaveLength(1);
  });

  it('rejects only pending requests', async () => {
    const { db, academyId } = await createTestDb();
    const active = await insertStudent(db, academyId);
    const code = await getInviteCode(db, academyId);
    await requestToJoin(db, { code, email: 'novo@example.com', input: selfSignupInput.parse(form) });
    const [pending] = await listStudents(db, { academyId, archived: false, pending: true });

    await rejectStudent(db, academyId, active.id);
    await rejectStudent(db, academyId, pending.id);
    expect((await db.select().from(students)).map((student) => student.id)).toEqual([active.id]);
  });
});

describe('canCreateAccount', () => {
  it('lets in registered e-mails, or anyone holding a valid invite code', async () => {
    const { db, academyId } = await createTestDb();
    await db.insert(staff).values({ academyId, email: 'prof@example.com', name: 'Prof', role: 'teacher' });
    const code = await getInviteCode(db, academyId);
    expect(await canCreateAccount(db, 'prof@example.com', null)).toBe(true);
    expect(await canCreateAccount(db, 'stranger@example.com', null)).toBe(false);
    expect(await canCreateAccount(db, 'stranger@example.com', 'wrong')).toBe(false);
    expect(await canCreateAccount(db, 'stranger@example.com', code)).toBe(true);
  });
});
