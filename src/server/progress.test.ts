import { describe, expect, it } from 'vitest';
import { classSessions } from '../db/schema';
import { saveAttendance } from './attendance';
import {
  adjustProgress,
  getProgressRules,
  listPromotions,
  listStudentProgress,
  promoteStudent,
  saveProgressRules,
  setProgressPercent,
} from './progress';
import { createTestDb, insertStudent } from './test-db';

const today = '2026-12-14';

async function attend(db: Awaited<ReturnType<typeof createTestDb>>['db'], academyId: string, studentId: string, dates: string[]) {
  for (const date of dates) {
    const [session] = await db.insert(classSessions).values({ academyId, date, startTime: '19:00', title: 'Gi' }).returning();
    await saveAttendance(db, { academyId, sessionId: session.id, studentIds: [studentId], recordedBy: null });
  }
}

describe('listStudentProgress', () => {
  it('counts only classes since the degree started and applies the default white belt goal', async () => {
    const { db, academyId } = await createTestDb();
    const student = await insertStudent(db, academyId, { degreeSince: '2026-12-01' });
    await attend(db, academyId, student.id, ['2026-11-20', '2026-12-02', '2026-12-10', '2026-12-12']);
    const [row] = await listStudentProgress(db, { academyId, today });
    expect(row.attendedInDegree).toBe(3);
    expect(row.progress).toEqual({ percent: 15, goal: 20, isReady: false });
  });

  it('uses the rules saved by the teacher', async () => {
    const { db, academyId } = await createTestDb();
    await insertStudent(db, academyId, { degreeSince: today });
    const rules = await getProgressRules(db, academyId);
    await saveProgressRules(db, academyId, { ...rules, classesPerBelt: { ...rules.classesPerBelt, white: 40 } });
    const [row] = await listStudentProgress(db, { academyId, today });
    expect(row.progress?.goal).toBe(10);
  });
});

describe('adjustProgress', () => {
  it('adds a bonus and locks the bar at its current value', async () => {
    const { db, academyId } = await createTestDb();
    const student = await insertStudent(db, academyId, { degreeSince: '2026-12-01' });
    await attend(db, academyId, student.id, ['2026-12-10', '2026-12-12']);
    await adjustProgress(db, { academyId, studentId: student.id, today, adjustment: 2, isLocked: true });
    await attend(db, academyId, student.id, ['2026-12-13', '2026-12-14']);
    const [row] = await listStudentProgress(db, { academyId, today });
    expect(row.progress?.percent).toBe(20);
    expect(row.student.progressLockedPercent).toBe(20);
  });
});

describe('setProgressPercent', () => {
  it('puts the bar where the teacher dragged it, only inside the academy', async () => {
    const { db, academyId } = await createTestDb();
    const student = await insertStudent(db, academyId, { degreeSince: '2026-12-01' });
    await attend(db, academyId, student.id, ['2026-12-10', '2026-12-12']);
    expect(await setProgressPercent(db, { academyId, studentId: student.id, today, percent: 60 })).toBe(true);
    const [row] = await listStudentProgress(db, { academyId, today });
    expect(row.progress?.percent).toBe(60);
    expect(row.student.progressAdjustment).toBe(10);
    expect(await setProgressPercent(db, { academyId: crypto.randomUUID(), studentId: student.id, today, percent: 0 })).toBe(false);
  });
});

describe('promoteStudent', () => {
  it('records the promotion and restarts the bar', async () => {
    const { db, academyId } = await createTestDb();
    const student = await insertStudent(db, academyId, { degreeSince: '2026-12-01', progressAdjustment: 5, progressLockedPercent: 30 });
    await attend(db, academyId, student.id, ['2026-12-10']);
    expect(await promoteStudent(db, { academyId, studentId: student.id, promotedBy: null, date: today, belt: 'white', degree: 1 })).toBe(
      true,
    );
    const [row] = await listStudentProgress(db, { academyId, today });
    expect(row.student).toMatchObject({ degree: 1, degreeSince: today, progressAdjustment: 0, progressLockedPercent: null });
    expect(row.attendedInDegree).toBe(0);
    expect(await listPromotions(db, student.id)).toMatchObject([{ belt: 'white', degree: 1, date: today }]);
  });

  it('refuses to lower or repeat the current rank', async () => {
    const { db, academyId } = await createTestDb();
    const student = await insertStudent(db, academyId, { belt: 'blue', degree: 2 });
    expect(await promoteStudent(db, { academyId, studentId: student.id, promotedBy: null, date: today, belt: 'blue', degree: 2 })).toBe(
      false,
    );
    expect(await listPromotions(db, student.id)).toEqual([]);
  });
});
