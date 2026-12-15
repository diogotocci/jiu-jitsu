import { and, asc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { STAFF_ROLES } from '../domain/roles';
import { staff, user } from '../db/schema';
import type { Database } from '../db/types';
import { normalizeEmail } from './viewer';

export const staffInput = z.object({
  name: z.string().trim().min(2, 'Informe o nome').max(120),
  email: z.string().trim().pipe(z.email('E-mail inválido')).transform(normalizeEmail),
  role: z.enum(STAFF_ROLES, 'Escolha a função'),
});

export type StaffInput = z.infer<typeof staffInput>;

export async function listStaff(db: Database, academyId: string) {
  return db.select().from(staff).where(eq(staff.academyId, academyId)).orderBy(asc(staff.role), asc(staff.name));
}

/** Adds someone to the team. They sign in with the Google account of that e-mail. */
export async function addStaffMember(db: Database, options: { academyId: string; input: StaffInput }) {
  const [created] = await db
    .insert(staff)
    .values({ ...options.input, academyId: options.academyId })
    .onConflictDoNothing()
    .returning({ id: staff.id });
  return created ? ('created' as const) : ('duplicate' as const);
}

/** Removes someone from the team and deletes their sign-in account and sessions; what they recorded stays. */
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
