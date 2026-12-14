import { and, asc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { staff, user } from '../db/schema';
import type { Database } from '../db/types';
import { MIN_PASSWORD_LENGTH } from '../domain/password';
import type { Auth } from '../lib/create-auth';
import { normalizeEmail } from './viewer';

export const passwordInput = z
  .string()
  .min(MIN_PASSWORD_LENGTH, `A senha precisa ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres`)
  .max(128);

export const staffInput = z.object({
  name: z.string().trim().min(2, 'Informe o nome').max(120),
  email: z.string().trim().pipe(z.email('E-mail inválido')).transform(normalizeEmail),
  role: z.enum(['teacher', 'instructor'], 'Escolha a função'),
  password: passwordInput,
});

export type StaffInput = z.infer<typeof staffInput>;

export async function listStaff(db: Database, academyId: string) {
  return db.select().from(staff).where(eq(staff.academyId, academyId)).orderBy(asc(staff.role), asc(staff.name));
}

/** Sets the sign-in password of an e-mail, creating the auth user and its credential account when missing. */
async function setPasswordForEmail(auth: Auth, options: { email: string; name: string; password: string }) {
  const context = await auth.$context;
  const hash = await context.password.hash(options.password);
  const existing = await context.internalAdapter.findUserByEmail(options.email, { includeAccounts: true });
  if (!existing) {
    const created = await context.internalAdapter.createUser(
      { email: options.email, name: options.name, emailVerified: true },
      { method: 'email-password' },
    );
    await context.internalAdapter.linkAccount({ userId: created.id, providerId: 'credential', accountId: created.id, password: hash });
    return;
  }
  const userId = existing.user.id;
  if (existing.accounts.some((account) => account.providerId === 'credential')) {
    await context.internalAdapter.updatePassword(userId, hash);
  } else {
    await context.internalAdapter.linkAccount({ userId, providerId: 'credential', accountId: userId, password: hash });
  }
  // A new password signs the person out of every device.
  await context.internalAdapter.deleteUserSessions(userId);
}

export async function addStaffMember(db: Database, auth: Auth, options: { academyId: string; input: StaffInput }) {
  const { academyId, input } = options;
  const [created] = await db
    .insert(staff)
    .values({ academyId, email: input.email, name: input.name, role: input.role })
    .onConflictDoNothing()
    .returning({ id: staff.id });
  if (!created) return 'duplicate' as const;
  await setPasswordForEmail(auth, input);
  return 'created' as const;
}

export async function setStaffPassword(db: Database, auth: Auth, options: { academyId: string; staffId: string; password: string }) {
  const [member] = await db
    .select()
    .from(staff)
    .where(and(eq(staff.academyId, options.academyId), eq(staff.id, options.staffId)));
  if (!member) return false;
  await setPasswordForEmail(auth, { email: member.email, name: member.name, password: options.password });
  return true;
}

/** Removes someone from the team and deletes their sign-in account; what they recorded stays. */
export async function removeStaffMember(db: Database, options: { academyId: string; staffId: string }) {
  return db.transaction(async (tx) => {
    const [removed] = await tx
      .delete(staff)
      .where(and(eq(staff.academyId, options.academyId), eq(staff.id, options.staffId)))
      .returning({ email: staff.email });
    if (!removed) return false;
    await tx.delete(user).where(eq(user.email, removed.email));
    return true;
  });
}
