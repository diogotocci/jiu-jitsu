import { and, eq, isNull } from 'drizzle-orm';
import { staff, students } from '../db/schema';
import type { Database } from '../db/types';

export type StaffMember = typeof staff.$inferSelect;
export type Student = typeof students.$inferSelect;

export type Viewer = { kind: 'staff'; member: StaffMember } | { kind: 'student'; students: Student[] } | { kind: 'unknown' };

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * Who is signing in with this e-mail. Staff wins over student: a student who is also an instructor uses a
 * separate account for the instructor role (requirements 3.1). Archived students lose access.
 */
export async function findViewerByEmail(db: Database, email: string): Promise<Viewer> {
  const normalized = normalizeEmail(email);
  const [member] = await db.select().from(staff).where(eq(staff.email, normalized)).limit(1);
  if (member) return { kind: 'staff', member };

  const linked = await db
    .select()
    .from(students)
    .where(and(eq(students.email, normalized), isNull(students.archivedAt)))
    .orderBy(students.name);
  return linked.length > 0 ? { kind: 'student', students: linked } : { kind: 'unknown' };
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Route ids come from the URL; anything that is not a UUID would make Postgres throw instead of returning nothing. */
export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}
