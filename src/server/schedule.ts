import { and, asc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { weekdayOf } from '../domain/dates';
import { classSessions, classSlots } from '../db/schema';
import type { Database } from '../db/types';

export const slotInput = z.object({
  weekday: z.coerce.number().int().min(0).max(6),
  startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Horário inválido'),
  title: z.string().trim().min(2, 'Informe o nome da aula').max(80),
});

export type SlotInput = z.infer<typeof slotInput>;

export const sessionInput = slotInput.omit({ weekday: true }).extend({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export async function listSlots(db: Database, academyId: string) {
  return db
    .select()
    .from(classSlots)
    .where(eq(classSlots.academyId, academyId))
    .orderBy(asc(classSlots.weekday), asc(classSlots.startTime));
}

export async function createSlot(db: Database, academyId: string, input: SlotInput) {
  await db.insert(classSlots).values({ ...input, academyId });
}

export async function deleteSlot(db: Database, academyId: string, slotId: string) {
  await db.delete(classSlots).where(and(eq(classSlots.academyId, academyId), eq(classSlots.id, slotId)));
}

export type ClassOnDate = { slotId: string | null; sessionId: string | null; startTime: string; title: string };

/** Classes of a date: the weekly schedule for that weekday plus sessions already opened or added that day. */
export async function listClassesOn(db: Database, academyId: string, date: string): Promise<ClassOnDate[]> {
  const [slots, sessions] = await Promise.all([
    db
      .select()
      .from(classSlots)
      .where(and(eq(classSlots.academyId, academyId), eq(classSlots.weekday, weekdayOf(date)))),
    db
      .select()
      .from(classSessions)
      .where(and(eq(classSessions.academyId, academyId), eq(classSessions.date, date))),
  ]);
  const classes: ClassOnDate[] = sessions.map((session) => ({
    slotId: session.slotId,
    sessionId: session.id,
    startTime: session.startTime,
    title: session.title,
  }));
  for (const slot of slots) {
    if (!sessions.some((session) => session.slotId === slot.id)) {
      classes.push({ slotId: slot.id, sessionId: null, startTime: slot.startTime, title: slot.title });
    }
  }
  return classes.sort((a, b) => a.startTime.localeCompare(b.startTime));
}

/** Returns the session of a scheduled class on a date, creating it on first use. */
export async function openScheduledSession(db: Database, academyId: string, slotId: string, date: string) {
  const [slot] = await db
    .select()
    .from(classSlots)
    .where(and(eq(classSlots.academyId, academyId), eq(classSlots.id, slotId)));
  if (!slot) return null;
  if (slot.weekday !== weekdayOf(date)) return null;

  await db.insert(classSessions).values({ academyId, slotId, date, startTime: slot.startTime, title: slot.title }).onConflictDoNothing();
  const [session] = await db
    .select({ id: classSessions.id })
    .from(classSessions)
    .where(and(eq(classSessions.slotId, slotId), eq(classSessions.date, date)));
  return session.id;
}

/** One-off class (private lesson, seminar, open mat) that is not in the weekly schedule. */
export async function createExtraSession(db: Database, academyId: string, input: z.infer<typeof sessionInput>) {
  const [created] = await db
    .insert(classSessions)
    .values({ ...input, academyId, slotId: null })
    .returning({ id: classSessions.id });
  return created.id;
}

export async function getSession(db: Database, academyId: string, sessionId: string) {
  const [session] = await db
    .select()
    .from(classSessions)
    .where(and(eq(classSessions.academyId, academyId), eq(classSessions.id, sessionId)));
  return session ?? null;
}
