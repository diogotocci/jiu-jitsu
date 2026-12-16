import { randomBytes } from 'node:crypto';
import { and, eq, isNotNull } from 'drizzle-orm';
import { z } from 'zod';
import { academies, students } from '../db/schema';
import type { Database } from '../db/types';
import { studentInput } from './students';
import { findViewerByEmail, normalizeEmail } from './viewer';

export const INVITE_COOKIE = 'invite_code';

const required = (message: string) => z.string().trim().min(1, message);

/** What a student fills in on the invite page. Everything is required except the nickname (Diogo, 16/12/2026). */
export const selfSignupInput = studentInput.omit({ email: true }).extend({
  birthDate: required('Informe a data de nascimento').pipe(studentInput.shape.birthDate),
  phone: required('Informe o telefone').max(40),
  emergencyContact: required('Informe o contato de emergência').max(200),
  healthNotes: required('Informe lesões ou problemas de saúde (ou escreva "nenhum")').max(2000),
});

export type SelfSignupInput = z.infer<typeof selfSignupInput>;

const newCode = () => randomBytes(9).toString('base64url');

/** The academy's current invite code, created on first use. */
export async function getInviteCode(db: Database, academyId: string): Promise<string> {
  const [academy] = await db.select({ inviteCode: academies.inviteCode }).from(academies).where(eq(academies.id, academyId));
  return academy?.inviteCode ?? rotateInviteCode(db, academyId);
}

/** Replaces the invite code, so links already sent stop working. */
export async function rotateInviteCode(db: Database, academyId: string): Promise<string> {
  const inviteCode = newCode();
  await db.update(academies).set({ inviteCode }).where(eq(academies.id, academyId));
  return inviteCode;
}

export async function findAcademyByInvite(db: Database, code: string) {
  if (!code) return null;
  const [academy] = await db
    .select({ id: academies.id, name: academies.name })
    .from(academies)
    .where(and(isNotNull(academies.inviteCode), eq(academies.inviteCode, code)));
  return academy ?? null;
}

/** Google may create an account for registered e-mails, or for anyone who came through a valid invite link. */
export async function canCreateAccount(db: Database, email: string, inviteCode: string | null): Promise<boolean> {
  if ((await findViewerByEmail(db, email)).kind !== 'unknown') return true;
  return inviteCode !== null && (await findAcademyByInvite(db, inviteCode)) !== null;
}

/** Creates a pending student from the invite page. The teacher approves, edits or rejects it later. */
export async function requestToJoin(db: Database, options: { code: string; email: string; input: SelfSignupInput }) {
  const academy = await findAcademyByInvite(db, options.code);
  if (!academy) return 'invalid-code' as const;
  const email = normalizeEmail(options.email);
  if ((await findViewerByEmail(db, email)).kind !== 'unknown') return 'already-registered' as const;
  await db.insert(students).values({ ...options.input, email, academyId: academy.id, pendingSince: new Date() });
  return 'requested' as const;
}

export async function approveStudent(db: Database, academyId: string, studentId: string) {
  await db
    .update(students)
    .set({ pendingSince: null })
    .where(and(eq(students.academyId, academyId), eq(students.id, studentId)));
}

/** Deletes a sign-up request. Students already approved are never deleted here. */
export async function rejectStudent(db: Database, academyId: string, studentId: string) {
  await db.delete(students).where(and(eq(students.academyId, academyId), eq(students.id, studentId), isNotNull(students.pendingSince)));
}
