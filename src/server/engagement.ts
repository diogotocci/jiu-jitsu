import { and, eq, isNull, max } from 'drizzle-orm';
import { birthdayInNextDays, daysWithoutTraining, isMissing } from '../domain/engagement';
import { attendances, classSessions, students } from '../db/schema';
import type { Database } from '../db/types';

const activeIn = (academyId: string) => and(eq(students.academyId, academyId), isNull(students.archivedAt), isNull(students.pendingSince));

/** Active students a week or more without training, longest absence first. Injured students are left out. */
export async function listMissingStudents(db: Database, { academyId, today }: { academyId: string; today: string }) {
  const rows = await db
    .select({ student: students, lastClass: max(classSessions.date) })
    .from(students)
    .leftJoin(attendances, eq(attendances.studentId, students.id))
    .leftJoin(classSessions, eq(classSessions.id, attendances.sessionId))
    .where(and(activeIn(academyId), isNull(students.injuryPausedSince)))
    .groupBy(students.id);
  return rows
    .map(({ student, lastClass }) => {
      const since = student.injuryResumedOn ?? student.academyStartDate ?? student.createdAt.toISOString().slice(0, 10);
      const last = lastClass && student.injuryResumedOn && student.injuryResumedOn > lastClass ? student.injuryResumedOn : lastClass;
      return { student, lastClass, days: daysWithoutTraining({ lastClass: last, since, today }) };
    })
    .filter((row) => isMissing(row.days))
    .sort((a, b) => b.days - a.days);
}

/** Active students with a birthday in the next `days` days (default a week), soonest first. */
export async function listBirthdays(db: Database, { academyId, today, days = 7 }: { academyId: string; today: string; days?: number }) {
  const rows = await db
    .select({ id: students.id, name: students.name, nickname: students.nickname, birthDate: students.birthDate, phone: students.phone })
    .from(students)
    .where(activeIn(academyId));
  return rows
    .map((row) => ({ ...row, inDays: birthdayInNextDays(row.birthDate, today, days) }))
    .filter((row): row is typeof row & { inDays: number } => row.inDays !== null)
    .sort((a, b) => a.inDays - b.inDays);
}

/** Pauses the progress bar for an injury, or ends the pause; inactivity counts again from the return date. */
export async function setInjuryPause(
  db: Database,
  { academyId, studentId, paused, today }: { academyId: string; studentId: string; paused: boolean; today: string },
) {
  await db
    .update(students)
    .set(paused ? { injuryPausedSince: today } : { injuryPausedSince: null, injuryResumedOn: today })
    .where(and(eq(students.academyId, academyId), eq(students.id, studentId)));
}
