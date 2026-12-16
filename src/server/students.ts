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
const optionalDate = z.union([isoDate, z.literal('').transform(() => null)]);
const optionalInt = (min: number, max: number, message: string) =>
  z.union([z.literal('').transform(() => null), z.coerce.number().int(message).min(min, message).max(max, message)]);

/** Validates the student form. Error messages are shown to the teacher. */
export const studentInput = z.object({
  name: z.string().trim().min(2, 'Informe o nome').max(120),
  nickname: optionalText,
  email: z.string().trim().pipe(z.email('E-mail inválido')).transform(normalizeEmail),
  birthDate: optionalDate,
  phone: optionalText,
  emergencyContact: optionalText,
  healthNotes: z
    .string()
    .trim()
    .max(2000)
    .transform((value) => value || null),
  healthPlan: optionalText,
  guardianName: optionalText,
  weightKg: optionalInt(10, 250, 'Peso inválido'),
  academyStartDate: optionalDate,
  bjjStartDate: optionalDate,
  previousAcademy: optionalText,
  goal: optionalText,
  trainingsPerWeek: optionalInt(1, 14, 'Treinos por semana inválido'),
  belt: z.enum(BELTS.map((belt) => belt.id) as [string, ...string[]], 'Escolha a faixa'),
  degree: z.coerce.number().int().min(0).max(MAX_DEGREE),
  degreeSince: isoDate,
  cameFromOtherAcademy: z.boolean(),
});

export type StudentInput = z.infer<typeof studentInput>;
/** Without the health fields the stored values are kept (only teachers edit health data). */
export type StudentSave = Omit<StudentInput, 'healthNotes' | 'healthPlan'> & { healthNotes?: string | null; healthPlan?: string | null };

const TEXT_FIELDS = [
  'name',
  'nickname',
  'email',
  'birthDate',
  'phone',
  'emergencyContact',
  'healthNotes',
  'healthPlan',
  'guardianName',
  'weightKg',
  'academyStartDate',
  'bjjStartDate',
  'previousAcademy',
  'goal',
  'trainingsPerWeek',
  'belt',
  'degree',
  'degreeSince',
] as const;

/** Raw values of the student form, shared by the staff form and the invite sign-up. */
export function readStudentForm(formData: FormData) {
  const values = Object.fromEntries(TEXT_FIELDS.map((name) => [name, String(formData.get(name) ?? '')]));
  return { ...values, cameFromOtherAcademy: formData.get('cameFromOtherAcademy') === 'on' };
}

/** Active, archived, or (with `pending`) sign-up requests waiting for approval. */
export async function listStudents(db: Database, options: { academyId: string; archived: boolean; pending?: boolean; search?: string }) {
  const search = options.search?.trim();
  return db
    .select()
    .from(students)
    .where(
      and(
        eq(students.academyId, options.academyId),
        options.archived ? isNotNull(students.archivedAt) : isNull(students.archivedAt),
        options.pending ? isNotNull(students.pendingSince) : isNull(students.pendingSince),
        search ? or(ilike(students.name, `%${search}%`), ilike(students.nickname, `%${search}%`)) : undefined,
      ),
    )
    .orderBy(asc(students.name));
}

export async function createStudent(db: Database, academyId: string, input: StudentSave) {
  const [created] = await db
    .insert(students)
    .values({ ...input, academyId })
    .returning({ id: students.id });
  return created.id;
}

export async function updateStudent(db: Database, academyId: string, studentId: string, input: StudentSave) {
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
