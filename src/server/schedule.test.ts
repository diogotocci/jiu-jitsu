import { describe, expect, it } from 'vitest';
import { academies, staff } from '../db/schema';
import { createExtraSession, createSlot, describeClassPlace, getSession, listClassesOn, listSlots, openScheduledSession } from './schedule';
import { createTestDb } from './test-db';

const noPlace = { location: null, instructorId: null };

describe('schedule', () => {
  it('lists the weekly classes of a date and opens each one only once', async () => {
    const { db, academyId } = await createTestDb();
    await createSlot(db, academyId, { weekday: 1, startTime: '19:00', title: 'Gi adulto', ...noPlace });
    await createSlot(db, academyId, { weekday: 2, startTime: '18:00', title: 'Kids', ...noPlace });
    const [{ slot: monday }] = await listSlots(db, academyId);

    const before = await listClassesOn(db, academyId, '2026-12-14');
    expect(before).toEqual([
      { slotId: monday.id, sessionId: null, startTime: '19:00', title: 'Gi adulto', location: null, instructorName: null },
    ]);

    const first = await openScheduledSession(db, academyId, monday.id, '2026-12-14');
    const second = await openScheduledSession(db, academyId, monday.id, '2026-12-14');
    expect(first).toBe(second);

    await createExtraSession(db, academyId, { date: '2026-12-14', startTime: '10:00', title: 'Particular', ...noPlace });
    const after = await listClassesOn(db, academyId, '2026-12-14');
    expect(after.map((item) => [item.title, item.sessionId !== null])).toEqual([
      ['Particular', true],
      ['Gi adulto', true],
    ]);
  });

  it('does not open a weekly class on a different weekday', async () => {
    const { db, academyId } = await createTestDb();
    await createSlot(db, academyId, { weekday: 1, startTime: '19:00', title: 'Gi adulto', ...noPlace });
    const [{ slot: monday }] = await listSlots(db, academyId);
    expect(await openScheduledSession(db, academyId, monday.id, '2026-12-15')).toBeNull();
  });

  it('keeps the place and teacher of a class, and drops teachers from other academies', async () => {
    const { db, academyId } = await createTestDb();
    const [other] = await db.insert(academies).values({ name: 'Outra' }).returning();
    const [teacher] = await db
      .insert(staff)
      .values({ academyId, email: 'prof@example.com', name: 'Prof Teste', role: 'teacher' })
      .returning();
    const [outsider] = await db
      .insert(staff)
      .values({ academyId: other.id, email: 'x@example.com', name: 'X', role: 'teacher' })
      .returning();

    await createSlot(db, academyId, { weekday: 1, startTime: '19:00', title: 'Gi', location: 'Sede', instructorId: teacher.id });
    await createSlot(db, academyId, { weekday: 1, startTime: '20:00', title: 'No-gi', location: null, instructorId: outsider.id });
    const classes = await listClassesOn(db, academyId, '2026-12-14');
    expect(classes.map(describeClassPlace)).toEqual(['Sede, com Prof Teste', '']);

    const sessionId = await openScheduledSession(db, academyId, classes[0].slotId!, '2026-12-14');
    expect(await getSession(db, academyId, sessionId!)).toMatchObject({ location: 'Sede', instructorName: 'Prof Teste' });
  });
});
