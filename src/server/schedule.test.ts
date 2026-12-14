import { describe, expect, it } from 'vitest';
import { createExtraSession, createSlot, listClassesOn, listSlots, openScheduledSession } from './schedule';
import { createTestDb } from './test-db';

describe('schedule', () => {
  it('lists the weekly classes of a date and opens each one only once', async () => {
    const { db, academyId } = await createTestDb();
    await createSlot(db, academyId, { weekday: 1, startTime: '19:00', title: 'Gi adulto' });
    await createSlot(db, academyId, { weekday: 2, startTime: '18:00', title: 'Kids' });
    const [monday] = await listSlots(db, academyId);

    const before = await listClassesOn(db, academyId, '2026-12-14');
    expect(before).toEqual([{ slotId: monday.id, sessionId: null, startTime: '19:00', title: 'Gi adulto' }]);

    const first = await openScheduledSession(db, academyId, monday.id, '2026-12-14');
    const second = await openScheduledSession(db, academyId, monday.id, '2026-12-14');
    expect(first).toBe(second);

    await createExtraSession(db, academyId, { date: '2026-12-14', startTime: '10:00', title: 'Particular' });
    const after = await listClassesOn(db, academyId, '2026-12-14');
    expect(after.map((item) => [item.title, item.sessionId !== null])).toEqual([
      ['Particular', true],
      ['Gi adulto', true],
    ]);
  });

  it('does not open a weekly class on a different weekday', async () => {
    const { db, academyId } = await createTestDb();
    await createSlot(db, academyId, { weekday: 1, startTime: '19:00', title: 'Gi adulto' });
    const [monday] = await listSlots(db, academyId);
    expect(await openScheduledSession(db, academyId, monday.id, '2026-12-15')).toBeNull();
  });
});
