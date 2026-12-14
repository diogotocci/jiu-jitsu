import { eq } from 'drizzle-orm';
import { staff } from '../db/schema';
import type { Database } from '../db/types';

export type StaffMember = typeof staff.$inferSelect;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** The teacher or instructor behind a signed-in e-mail, or null when the e-mail is not on the staff list. */
export async function findStaffByEmail(db: Database, email: string): Promise<StaffMember | null> {
  const [member] = await db
    .select()
    .from(staff)
    .where(eq(staff.email, normalizeEmail(email)))
    .limit(1);
  return member ?? null;
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Route ids come from the URL; anything that is not a UUID would make Postgres throw instead of returning nothing. */
export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}
