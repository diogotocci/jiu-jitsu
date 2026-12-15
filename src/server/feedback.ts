import { and, desc, eq, gt, inArray, lte } from 'drizzle-orm';
import { z } from 'zod';
import { FEEDBACK_KINDS, feedbackCutoff } from '../domain/feedback';
import { classSessions, feedbacks, students } from '../db/schema';
import type { Database } from '../db/types';

export const feedbackInput = z.object({
  studentId: z.uuid(),
  kind: z.enum(FEEDBACK_KINDS, 'Escolha o tipo de feedback'),
  body: z.string().trim().min(2, 'Escreva o feedback').max(1000),
});

export type FeedbackInput = z.infer<typeof feedbackInput>;

export const replyInput = z.string().trim().max(500, 'Resposta muito longa');

/** Adds feedback for a student of the academy. Returns false when the student is not in the academy. */
export async function addFeedback(
  db: Database,
  options: { academyId: string; sessionId: string; authorId: string | null; input: FeedbackInput },
) {
  const { academyId, sessionId, authorId, input } = options;
  const [student] = await db
    .select({ id: students.id })
    .from(students)
    .where(and(eq(students.academyId, academyId), eq(students.id, input.studentId)));
  if (!student) return false;
  await db.insert(feedbacks).values({ ...input, sessionId, authorId });
  return true;
}

export async function deleteFeedback(db: Database, sessionId: string, feedbackId: string) {
  await db.delete(feedbacks).where(and(eq(feedbacks.sessionId, sessionId), eq(feedbacks.id, feedbackId)));
}

/** Expired feedback is deleted, not archived: there is no feedback history (requirements 3.5). */
export async function purgeExpiredFeedback(db: Database, now: Date) {
  await db.delete(feedbacks).where(lte(feedbacks.createdAt, feedbackCutoff(now)));
}

export async function listSessionFeedback(db: Database, sessionId: string, now: Date) {
  return db
    .select({
      id: feedbacks.id,
      kind: feedbacks.kind,
      body: feedbacks.body,
      reply: feedbacks.reply,
      createdAt: feedbacks.createdAt,
      studentName: students.name,
    })
    .from(feedbacks)
    .innerJoin(students, eq(students.id, feedbacks.studentId))
    .where(and(eq(feedbacks.sessionId, sessionId), gt(feedbacks.createdAt, feedbackCutoff(now))))
    .orderBy(desc(feedbacks.createdAt));
}

/** Active feedback of a student, newest first. Deliberately leaves out the author. */
export async function listStudentFeedback(db: Database, studentId: string, now: Date) {
  return db
    .select({
      id: feedbacks.id,
      kind: feedbacks.kind,
      body: feedbacks.body,
      reply: feedbacks.reply,
      repliedAt: feedbacks.repliedAt,
      createdAt: feedbacks.createdAt,
      classDate: classSessions.date,
      classTitle: classSessions.title,
    })
    .from(feedbacks)
    .innerJoin(classSessions, eq(classSessions.id, feedbacks.sessionId))
    .where(and(eq(feedbacks.studentId, studentId), gt(feedbacks.createdAt, feedbackCutoff(now))))
    .orderBy(desc(feedbacks.createdAt));
}

/**
 * Saves the student's reply to one of their active feedbacks; an empty reply removes it. `studentIds` are the
 * students of the signed-in e-mail, so a guardian can answer for each kid. Returns false when not allowed.
 */
export async function replyToFeedback(db: Database, options: { studentIds: string[]; feedbackId: string; reply: string; now: Date }) {
  const { studentIds, feedbackId, now } = options;
  const reply = replyInput.parse(options.reply) || null;
  const updated = await db
    .update(feedbacks)
    .set({ reply, repliedAt: reply ? now : null })
    .where(and(eq(feedbacks.id, feedbackId), inArray(feedbacks.studentId, studentIds), gt(feedbacks.createdAt, feedbackCutoff(now))))
    .returning({ id: feedbacks.id });
  return updated.length > 0;
}
