import { describe, expect, it } from 'vitest';
import { academies, classSessions, feedbacks } from '../db/schema';
import { addFeedback, listSessionFeedback, listStudentFeedback, purgeExpiredFeedback } from './feedback';
import { createTestDb, insertStudent } from './test-db';

async function setup() {
  const { db, academyId } = await createTestDb();
  const student = await insertStudent(db, academyId);
  const [session] = await db.insert(classSessions).values({ academyId, date: '2026-12-14', startTime: '19:00', title: 'Gi' }).returning();
  return { db, academyId, student, session };
}

describe('feedback', () => {
  it('shows a student only feedback written in the last seven days', async () => {
    const { db, student, session } = await setup();
    await db.insert(feedbacks).values([
      { sessionId: session.id, studentId: student.id, kind: 'positive', body: 'Boa guarda', createdAt: new Date('2026-12-14T12:00:00Z') },
      { sessionId: session.id, studentId: student.id, kind: 'improve', body: 'Postura', createdAt: new Date('2026-12-01T12:00:00Z') },
    ]);
    const visible = await listStudentFeedback(db, student.id, new Date('2026-12-15T12:00:00Z'));
    expect(visible.map((item) => item.body)).toEqual(['Boa guarda']);
    expect(Object.keys(visible[0])).not.toContain('authorId');
  });

  it('deletes expired feedback for good', async () => {
    const { db, session, student } = await setup();
    await db.insert(feedbacks).values({
      sessionId: session.id,
      studentId: student.id,
      kind: 'improve',
      body: 'Antiga',
      createdAt: new Date('2026-12-01T12:00:00Z'),
    });
    await purgeExpiredFeedback(db, new Date('2026-12-15T12:00:00Z'));
    expect(await db.select().from(feedbacks)).toHaveLength(0);
  });

  it('refuses feedback for a student of another academy', async () => {
    const { db, session } = await setup();
    const [other] = await db.insert(academies).values({ name: 'Outra' }).returning();
    const outsider = await insertStudent(db, other.id);
    const added = await addFeedback(db, {
      academyId: session.academyId,
      sessionId: session.id,
      authorId: null,
      input: { studentId: outsider.id, kind: 'positive', body: 'Teste' },
    });
    expect(added).toBe(false);
    expect(await listSessionFeedback(db, session.id, new Date())).toHaveLength(0);
  });
});
