import { and, asc, desc, eq, isNull, sql } from 'drizzle-orm';
import { z } from 'zod';
import { BELTS, isPromotion, MAX_DEGREE } from '../domain/belts';
import {
  adjustmentForPercent,
  computeProgress,
  DEFAULT_PROGRESS_RULES,
  isKid,
  type ProgressInput,
  type ProgressRules,
} from '../domain/progress';
import { academies, attendances, classSessions, promotions, staff, students } from '../db/schema';
import type { Database } from '../db/types';

const notes = z
  .string()
  .trim()
  .max(4000)
  .transform((value) => value || null);

export const fixedCommentsInput = z.object({
  improvementNotes: notes,
  strengthNotes: notes,
  studySuggestions: notes,
  internalNotes: notes,
});

const goal = z.coerce.number().int().min(1, 'A meta precisa ser de pelo menos 1 aula').max(1000);

export const progressRulesInput = z.object({
  classesPerBelt: z.object({ white: goal, blue: goal, purple: goal, brown: goal }),
  kidsClassesPerDegree: goal,
});

export const promotionInput = z.object({
  belt: z.enum(BELTS.map((belt) => belt.id) as [string, ...string[]], 'Escolha a faixa'),
  degree: z.coerce.number().int().min(0).max(MAX_DEGREE),
});

export async function getProgressRules(db: Database, academyId: string): Promise<ProgressRules> {
  const [academy] = await db.select({ rules: academies.progressRules }).from(academies).where(eq(academies.id, academyId));
  return academy?.rules ?? DEFAULT_PROGRESS_RULES;
}

export async function saveProgressRules(db: Database, academyId: string, rules: ProgressRules) {
  await db.update(academies).set({ progressRules: rules }).where(eq(academies.id, academyId));
}

/**
 * Active students with their progress toward the next degree. Pass studentId to load one student (archived
 * included, for their own page).
 */
export async function listStudentProgress(db: Database, options: { academyId: string; today: string; studentId?: string }) {
  const { academyId, today, studentId } = options;
  const inDegree = sql`${classSessions.date} >= ${students.degreeSince}`;
  const [rules, rows] = await Promise.all([
    getProgressRules(db, academyId),
    db
      .select({
        student: students,
        attendedInDegree: sql<number>`count(${classSessions.id}) filter (where ${inDegree})`.mapWith(Number),
        lastClassInDegree: sql<string | null>`max(${classSessions.date}) filter (where ${inDegree})`,
      })
      .from(students)
      .leftJoin(attendances, eq(attendances.studentId, students.id))
      .leftJoin(classSessions, eq(classSessions.id, attendances.sessionId))
      .where(
        and(
          eq(students.academyId, academyId),
          studentId ? eq(students.id, studentId) : and(isNull(students.archivedAt), isNull(students.pendingSince)),
        ),
      )
      .groupBy(students.id)
      .orderBy(asc(students.name)),
  ]);
  return rows.map(({ student, attendedInDegree, lastClassInDegree }) => {
    const input: ProgressInput = {
      belt: student.belt,
      isKid: isKid(student.birthDate, today),
      attendedInDegree,
      lastTrainingDate: lastClassInDegree ?? student.degreeSince,
      today,
      adjustment: student.progressAdjustment,
      lockedPercent: student.progressLockedPercent,
      pausedSince: student.injuryPausedSince,
      resumedOn: student.injuryResumedOn,
      rules,
    };
    return { student, attendedInDegree, input, progress: computeProgress(input) };
  });
}

export async function saveFixedComments(db: Database, academyId: string, studentId: string, input: z.infer<typeof fixedCommentsInput>) {
  await db
    .update(students)
    .set(input)
    .where(and(eq(students.academyId, academyId), eq(students.id, studentId)));
}

/** Sets the bonus (in classes) and locks the bar at its current value, or unlocks it. */
export async function adjustProgress(
  db: Database,
  options: { academyId: string; studentId: string; today: string; adjustment: number; isLocked: boolean },
) {
  const { academyId, studentId, today, adjustment, isLocked } = options;
  await db
    .update(students)
    .set({ progressAdjustment: adjustment, progressLockedPercent: null })
    .where(and(eq(students.academyId, academyId), eq(students.id, studentId)));
  if (!isLocked) return;
  const [row] = await listStudentProgress(db, { academyId, today, studentId });
  await db
    .update(students)
    .set({ progressLockedPercent: row?.progress?.percent ?? 0 })
    .where(and(eq(students.academyId, academyId), eq(students.id, studentId)));
}

/** Moves the bar to the percentage the teacher dragged it to, by changing the bonus (and the lock, if any). */
export async function setProgressPercent(db: Database, options: { academyId: string; studentId: string; today: string; percent: number }) {
  const { academyId, studentId, today, percent } = options;
  const [row] = await listStudentProgress(db, { academyId, today, studentId });
  const next = row && adjustmentForPercent(row.input, percent);
  if (!next) return false;
  await db
    .update(students)
    .set({ progressAdjustment: next.adjustment, progressLockedPercent: next.lockedPercent })
    .where(and(eq(students.academyId, academyId), eq(students.id, studentId)));
  return true;
}

/** Gives a degree or belt: records it and restarts the bar for the new degree. Ranks never go down (9.12). */
export async function promoteStudent(
  db: Database,
  options: { academyId: string; studentId: string; promotedBy: string | null; date: string; belt: string; degree: number },
) {
  const { academyId, studentId, promotedBy, date, belt, degree } = options;
  return db.transaction(async (tx) => {
    const [current] = await tx
      .select({ belt: students.belt, degree: students.degree })
      .from(students)
      .where(and(eq(students.academyId, academyId), eq(students.id, studentId)));
    if (!current || !isPromotion(current, { belt, degree })) return false;
    const [student] = await tx
      .update(students)
      .set({ belt, degree, degreeSince: date, progressAdjustment: 0, progressLockedPercent: null })
      .where(and(eq(students.academyId, academyId), eq(students.id, studentId)))
      .returning({ id: students.id });
    if (!student) return false;
    await tx.insert(promotions).values({ studentId, belt, degree, date, promotedBy });
    return true;
  });
}

export async function listPromotions(db: Database, studentId: string) {
  return db
    .select({ id: promotions.id, belt: promotions.belt, degree: promotions.degree, date: promotions.date, by: staff.name })
    .from(promotions)
    .leftJoin(staff, eq(staff.id, promotions.promotedBy))
    .where(eq(promotions.studentId, studentId))
    .orderBy(desc(promotions.date), desc(promotions.createdAt));
}
