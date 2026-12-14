import { and, count, eq, gte, inArray, notInArray } from 'drizzle-orm';
import { attendances, classSessions, students } from '../db/schema';
import type { Database } from '../db/types';

export async function listPresentStudentIds(db: Database, sessionId: string): Promise<string[]> {
  const rows = await db.select({ studentId: attendances.studentId }).from(attendances).where(eq(attendances.sessionId, sessionId));
  return rows.map((row) => row.studentId);
}

/**
 * Replaces the attendance of a session with the given students. Ids outside the academy are ignored, so a
 * forged form cannot mark attendance for another academy's students.
 */
export async function saveAttendance(
  db: Database,
  options: { academyId: string; sessionId: string; studentIds: string[]; recordedBy: string | null },
) {
  const { academyId, sessionId, recordedBy } = options;
  const valid = options.studentIds.length
    ? await db
        .select({ id: students.id })
        .from(students)
        .where(and(eq(students.academyId, academyId), inArray(students.id, options.studentIds)))
    : [];
  const studentIds = valid.map((row) => row.id);

  await db.transaction(async (tx) => {
    await tx
      .delete(attendances)
      .where(and(eq(attendances.sessionId, sessionId), studentIds.length ? notInArray(attendances.studentId, studentIds) : undefined));
    if (studentIds.length) {
      await tx
        .insert(attendances)
        .values(studentIds.map((studentId) => ({ sessionId, studentId, recordedBy })))
        .onConflictDoNothing();
    }
  });
}

/** Attendance in the current degree (main number for the student) and overall. */
export async function countAttendance(db: Database, student: { id: string; degreeSince: string }) {
  const [[inDegree], [total]] = await Promise.all([
    db
      .select({ value: count() })
      .from(attendances)
      .innerJoin(classSessions, eq(classSessions.id, attendances.sessionId))
      .where(and(eq(attendances.studentId, student.id), gte(classSessions.date, student.degreeSince))),
    db.select({ value: count() }).from(attendances).where(eq(attendances.studentId, student.id)),
  ]);
  return { inDegree: inDegree.value, total: total.value };
}
