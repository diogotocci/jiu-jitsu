import { and, asc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { weekdayOf } from '../domain/dates';
import { classSessions, classSlots, staff } from '../db/schema';
import type { Database } from '../db/types';

export const slotInput = z.object({
  weekday: z.coerce.number().int().min(0).max(6),
  startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Horário inválido'),
  title: z.string().trim().min(2, 'Informe o nome da aula').max(80),
  location: z
    .string()
    .trim()
    .max(80)
    .transform((value) => value || null),
  instructorId: z.union([z.uuid(), z.literal('').transform(() => null)]),
});

/** Raw class form values (schedule and one-off classes share them). */
export function readClassForm(formData: FormData) {
  const text = (name: string) => String(formData.get(name) ?? '');
  return {
    weekday: text('weekday'),
    date: text('date'),
    startTime: text('startTime'),
    title: text('title'),
    location: text('location'),
    instructorId: text('instructorId'),
  };
}

/** Keeps the instructor only when they belong to the academy. */
async function ownInstructor(db: Database, academyId: string, instructorId: string | null) {
  if (!instructorId) return null;
  const [member] = await db
    .select({ id: staff.id })
    .from(staff)
    .where(and(eq(staff.academyId, academyId), eq(staff.id, instructorId)));
  return member?.id ?? null;
}

/** Places already used in the schedule, offered as suggestions in the class forms. */
export async function listLocations(db: Database, academyId: string) {
  const rows = await db.selectDistinct({ location: classSlots.location }).from(classSlots).where(eq(classSlots.academyId, academyId));
  return rows.flatMap((row) => (row.location ? [row.location] : [])).sort();
}

export type SlotInput = z.infer<typeof slotInput>;

export const sessionInput = slotInput.omit({ weekday: true }).extend({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export async function listSlots(db: Database, academyId: string) {
  return db
    .select({ slot: classSlots, instructorName: staff.name })
    .from(classSlots)
    .leftJoin(staff, eq(staff.id, classSlots.instructorId))
    .where(eq(classSlots.academyId, academyId))
    .orderBy(asc(classSlots.weekday), asc(classSlots.startTime));
}

export async function createSlot(db: Database, academyId: string, input: SlotInput) {
  const instructorId = await ownInstructor(db, academyId, input.instructorId);
  await db.insert(classSlots).values({ ...input, instructorId, academyId });
}

export async function deleteSlot(db: Database, academyId: string, slotId: string) {
  await db.delete(classSlots).where(and(eq(classSlots.academyId, academyId), eq(classSlots.id, slotId)));
}

export type ClassOnDate = {
  slotId: string | null;
  sessionId: string | null;
  startTime: string;
  title: string;
  location: string | null;
  instructorName: string | null;
};

/** Classes of a date: the weekly schedule for that weekday plus sessions already opened or added that day. */
export async function listClassesOn(db: Database, academyId: string, date: string): Promise<ClassOnDate[]> {
  const [slots, sessions, team] = await Promise.all([
    db
      .select()
      .from(classSlots)
      .where(and(eq(classSlots.academyId, academyId), eq(classSlots.weekday, weekdayOf(date)))),
    db
      .select()
      .from(classSessions)
      .where(and(eq(classSessions.academyId, academyId), eq(classSessions.date, date))),
    db.select({ id: staff.id, name: staff.name }).from(staff).where(eq(staff.academyId, academyId)),
  ]);
  const nameOf = (instructorId: string | null) => team.find((member) => member.id === instructorId)?.name ?? null;
  const classes: ClassOnDate[] = sessions.map((session) => ({
    slotId: session.slotId,
    sessionId: session.id,
    startTime: session.startTime,
    title: session.title,
    location: session.location,
    instructorName: nameOf(session.instructorId),
  }));
  for (const slot of slots) {
    if (!sessions.some((session) => session.slotId === slot.id)) {
      classes.push({
        slotId: slot.id,
        sessionId: null,
        startTime: slot.startTime,
        title: slot.title,
        location: slot.location,
        instructorName: nameOf(slot.instructorId),
      });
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

  await db
    .insert(classSessions)
    .values({
      academyId,
      slotId,
      date,
      startTime: slot.startTime,
      title: slot.title,
      location: slot.location,
      instructorId: slot.instructorId,
    })
    .onConflictDoNothing();
  const [session] = await db
    .select({ id: classSessions.id })
    .from(classSessions)
    .where(and(eq(classSessions.slotId, slotId), eq(classSessions.date, date)));
  return session.id;
}

/** One-off class (private lesson, seminar, open mat) that is not in the weekly schedule. */
export async function createExtraSession(db: Database, academyId: string, input: z.infer<typeof sessionInput>) {
  const instructorId = await ownInstructor(db, academyId, input.instructorId);
  const [created] = await db
    .insert(classSessions)
    .values({ ...input, instructorId, academyId, slotId: null })
    .returning({ id: classSessions.id });
  return created.id;
}

export async function getSession(db: Database, academyId: string, sessionId: string) {
  const [row] = await db
    .select({ session: classSessions, instructorName: staff.name })
    .from(classSessions)
    .leftJoin(staff, eq(staff.id, classSessions.instructorId))
    .where(and(eq(classSessions.academyId, academyId), eq(classSessions.id, sessionId)));
  return row ? { ...row.session, instructorName: row.instructorName } : null;
}

/** "Energizer, com Bernardo": where and with whom, for class lists. */
export function describeClassPlace(item: { location: string | null; instructorName: string | null }) {
  return [item.location, item.instructorName && `com ${item.instructorName}`].filter(Boolean).join(', ');
}
