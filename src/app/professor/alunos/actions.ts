'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getDb } from '@/db/client';
import { canEditHealth } from '@/domain/roles';
import { requireStaff } from '@/server/session';
import { createStudent, setStudentArchived, studentInput, updateStudent } from '@/server/students';
import type { FormState } from '../actions';

function parseStudentForm(formData: FormData) {
  const text = (name: string) => String(formData.get(name) ?? '');
  return studentInput.safeParse({
    name: text('name'),
    nickname: text('nickname'),
    email: text('email'),
    birthDate: text('birthDate'),
    phone: text('phone'),
    emergencyContact: text('emergencyContact'),
    healthNotes: text('healthNotes'),
    belt: text('belt'),
    degree: text('degree'),
    degreeSince: text('degreeSince'),
    cameFromOtherAcademy: formData.get('cameFromOtherAcademy') === 'on',
  });
}

/** Creates a student when studentId is null, otherwise updates it. */
export async function saveStudent(studentId: string | null, _state: FormState, formData: FormData): Promise<FormState> {
  const member = await requireStaff();
  const parsed = parseStudentForm(formData);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { healthNotes, ...rest } = parsed.data;
  const data = canEditHealth(member.role) ? { ...rest, healthNotes } : rest;
  const db = getDb();
  const id = studentId ?? (await createStudent(db, member.academyId, data));
  if (studentId) await updateStudent(db, member.academyId, studentId, data);
  revalidatePath('/professor/alunos');
  redirect(`/professor/alunos/${id}`);
}

export async function toggleArchived(studentId: string, archive: boolean) {
  const member = await requireStaff();
  await setStudentArchived(getDb(), member.academyId, studentId, archive);
  revalidatePath('/professor/alunos');
  revalidatePath(`/professor/alunos/${studentId}`);
}
