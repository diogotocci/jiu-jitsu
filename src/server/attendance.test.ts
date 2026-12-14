import { describe, expect, it } from 'vitest';
import { academies, classSessions } from '../db/schema';
import { countAttendance, listPresentStudentIds, saveAttendance } from './attendance';
import { createTestDb, insertStudent } from './test-db';

describe('attendance', () => {
  it('replaces the attendance list of a session and ignores students from other academies', async () => {
    const { db, academyId } = await createTestDb();
    const [other] = await db.insert(academies).values({ name: 'Outra' }).returning();
    const first = await insertStudent(db, academyId, { name: 'Primeiro' });
    const second = await insertStudent(db, academyId, { name: 'Segundo' });
    const outsider = await insertStudent(db, other.id, { name: 'De fora' });
    const [session] = await db.insert(classSessions).values({ academyId, date: '2026-12-14', startTime: '19:00', title: 'Gi' }).returning();

    await saveAttendance(db, { academyId, sessionId: session.id, studentIds: [first.id, outsider.id], recordedBy: null });
    expect(await listPresentStudentIds(db, session.id)).toEqual([first.id]);

    await saveAttendance(db, { academyId, sessionId: session.id, studentIds: [second.id], recordedBy: null });
    expect(await listPresentStudentIds(db, session.id)).toEqual([second.id]);

    await saveAttendance(db, { academyId, sessionId: session.id, studentIds: [], recordedBy: null });
    expect(await listPresentStudentIds(db, session.id)).toEqual([]);
  });

  it('counts attendance in the current degree from the degree start date', async () => {
    const { db, academyId } = await createTestDb();
    const student = await insertStudent(db, academyId, { degreeSince: '2026-12-10' });
    for (const date of ['2026-12-01', '2026-12-10', '2026-12-12']) {
      const [session] = await db.insert(classSessions).values({ academyId, date, startTime: '19:00', title: 'Gi' }).returning();
      await saveAttendance(db, { academyId, sessionId: session.id, studentIds: [student.id], recordedBy: null });
    }
    expect(await countAttendance(db, student)).toEqual({ inDegree: 2, total: 3 });
  });
});
