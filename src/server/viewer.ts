import { and, asc, eq, isNull } from 'drizzle-orm';
import { staff, students } from '../db/schema';
import type { Database } from '../db/types';

export type StaffMember = typeof staff.$inferSelect;
export type Student = typeof students.$inferSelect;

export type Viewer =
  | { kind: 'staff'; member: StaffMember; students: Student[] }
  | { kind: 'student'; students: Student[] }
  | { kind: 'pending' }
  | { kind: 'unknown' };

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * Who is behind a signed-in e-mail. Staff wins over student, but keeps the students linked to the same e-mail so
 * a team member who also trains can see their own student view. A guardian e-mail can reach several students
 * (kids). Archived students lose access; sign-up requests not yet approved are `pending`.
 */
export async function findViewerByEmail(db: Database, email: string): Promise<Viewer> {
  const normalized = normalizeEmail(email);
  const [[member], linked] = await Promise.all([
    db.select().from(staff).where(eq(staff.email, normalized)).limit(1),
    db
      .select()
      .from(students)
      .where(and(eq(students.email, normalized), isNull(students.archivedAt)))
      .orderBy(asc(students.name)),
  ]);
  const active = linked.filter((student) => student.pendingSince === null);
  if (member) return { kind: 'staff', member, students: active };
  if (active.length > 0) return { kind: 'student', students: active };
  // Signed up through the invite link and waiting for the teacher's approval.
  return linked.length > 0 ? { kind: 'pending' } : { kind: 'unknown' };
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Route ids come from the URL; anything that is not a UUID would make Postgres throw instead of returning nothing. */
export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}
