import { and, asc, eq, ilike, isNotNull, isNull, or } from 'drizzle-orm';
import { z } from 'zod';
import { BELTS, MAX_DEGREE } from '../domain/belts';
import { students } from '../db/schema';
import type { Database } from '../db/types';
import { normalizeEmail } from './viewer';

const optionalText = z
  .string()
  .trim()
  .max(500)
  .transform((value) => value || null);

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida');

/** Validates the student form. Error messages are shown to the teacher. */
export const studentInput = z.object({
  name: z.string().trim().min(2, 'Informe o nome').max(120),
  nickname: optionalText,
  email: z.email('E-mail inválido').transform(normalizeEmail),
  birthDate: z.union([isoDate, z.literal('').transform(() => null)]),
  phone: optionalText,
  emergencyContact: optionalText,
  healthNotes: z
    .string()
    .trim()
    .max(2000)
    .transform((value) => value || null),
  belt: z.enum(BELTS.map((belt) => belt.id) as [string, ...string[]], 'Escolha a faixa'),
  degree: z.coerce.number().int().min(0).max(MAX_DEGREE),
  degreeSince: isoDate,
  cameFromOtherAcademy: z.boolean(),
});

export type StudentInput = z.infer<typeof studentInput>;

export async function listStudents(db: Database, options: { academyId: string; archived: boolean; search?: string }) {
  const search = options.search?.trim();
  return db
    .select()
    .from(students)
    .where(
      and(
        eq(students.academyId, options.academyId),
        options.archived ? isNotNull(students.archivedAt) : isNull(students.archivedAt),
        search ? or(ilike(students.name, `%${search}%`), ilike(students.nickname, `%${search}%`)) : undefined,
      ),
    )
    .orderBy(asc(students.name));
}

export async function getStudent(db: Database, academyId: string, studentId: string) {
  const [student] = await db
    .select()
    .from(students)
    .where(and(eq(students.academyId, academyId), eq(students.id, studentId)));
  return student ?? null;
}

export async function createStudent(db: Database, academyId: string, input: StudentInput) {
  const [created] = await db
    .insert(students)
    .values({ ...input, academyId })
    .returning({ id: students.id });
  return created.id;
}

export async function updateStudent(db: Database, academyId: string, studentId: string, input: StudentInput) {
  await db
    .update(students)
    .set(input)
    .where(and(eq(students.academyId, academyId), eq(students.id, studentId)));
}

export async function setStudentArchived(db: Database, academyId: string, studentId: string, archived: boolean) {
  await db
    .update(students)
    .set({ archivedAt: archived ? new Date() : null })
    .where(and(eq(students.academyId, academyId), eq(students.id, studentId)));
}
