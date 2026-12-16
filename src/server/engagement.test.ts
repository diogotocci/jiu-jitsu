import { describe, expect, it } from 'vitest';
import { classSessions } from '../db/schema';
import { saveAttendance } from './attendance';
import { listBirthdays, listMissingStudents, setInjuryPause } from './engagement';
import { listStudentProgress } from './progress';
import { createTestDb, insertStudent } from './test-db';

const today = '2026-12-16';

async function attend(db: Awaited<ReturnType<typeof createTestDb>>['db'], academyId: string, studentId: string, date: string) {
  const [session] = await db.insert(classSessions).values({ academyId, date, startTime: '19:00', title: 'Gi' }).returning();
  await saveAttendance(db, { academyId, sessionId: session.id, studentIds: [studentId], recordedBy: null });
}

describe('listMissingStudents', () => {
  it('lists students a week or more without training, longest first, skipping injured ones', async () => {
    const { db, academyId } = await createTestDb();
    const recent = await insertStudent(db, academyId, { name: 'Recente', degreeSince: '2026-01-01' });
    const away = await insertStudent(db, academyId, { name: 'Sumido', degreeSince: '2026-01-01' });
    const longAway = await insertStudent(db, academyId, { name: 'Muito sumido', degreeSince: '2026-01-01' });
    const injured = await insertStudent(db, academyId, { name: 'Lesionado', degreeSince: '2026-01-01' });
    await attend(db, academyId, recent.id, '2026-12-12');
    await attend(db, academyId, away.id, '2026-12-08');
    await attend(db, academyId, longAway.id, '2026-11-20');
    await attend(db, academyId, injured.id, '2026-11-20');
    await setInjuryPause(db, { academyId, studentId: injured.id, paused: true, today });
    const missing = await listMissingStudents(db, { academyId, today });
    expect(missing.map((row) => [row.student.name, row.days])).toEqual([
      ['Muito sumido', 26],
      ['Sumido', 8],
    ]);
  });
});

describe('setInjuryPause', () => {
  it('freezes the bar while paused and counts from the return date after', async () => {
    const { db, academyId } = await createTestDb();
    const student = await insertStudent(db, academyId, { degreeSince: '2026-10-01' });
    await attend(db, academyId, student.id, '2026-10-02');
    await setInjuryPause(db, { academyId, studentId: student.id, paused: true, today: '2026-10-03' });
    const [paused] = await listStudentProgress(db, { academyId, today });
    expect(paused.progress?.percent).toBe(5);
    await setInjuryPause(db, { academyId, studentId: student.id, paused: false, today });
    const [back] = await listStudentProgress(db, { academyId, today });
    expect(back.student).toMatchObject({ injuryPausedSince: null, injuryResumedOn: today });
    expect(back.progress?.percent).toBe(5);
  });
});

describe('listBirthdays', () => {
  it('lists birthdays in the next week, soonest first', async () => {
    const { db, academyId } = await createTestDb();
    await insertStudent(db, academyId, { name: 'Hoje', birthDate: '2000-12-16' });
    await insertStudent(db, academyId, { name: 'Sabado', birthDate: '1995-12-19' });
    await insertStudent(db, academyId, { name: 'Longe', birthDate: '1995-12-30' });
    const birthdays = await listBirthdays(db, { academyId, today });
    expect(birthdays.map((row) => [row.name, row.inDays])).toEqual([
      ['Hoje', 0],
      ['Sabado', 3],
    ]);
  });
});
