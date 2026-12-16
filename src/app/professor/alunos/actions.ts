'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getDb } from '@/db/client';
import { canEditHealth } from '@/domain/roles';
import { requireStaff } from '@/server/session';
import { approveStudent, rejectStudent, rotateInviteCode } from '@/server/invites';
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

/** Accepts a sign-up request from the invite link; the student can then use the app. */
export async function approveRequest(studentId: string) {
  const member = await requireStaff();
  await approveStudent(getDb(), member.academyId, studentId);
  revalidatePath('/professor/alunos');
  revalidatePath(`/professor/alunos/${studentId}`);
}

export async function rejectRequest(studentId: string) {
  const member = await requireStaff();
  await rejectStudent(getDb(), member.academyId, studentId);
  revalidatePath('/professor/alunos');
  redirect('/professor/alunos?aba=pedidos');
}

/** Old links stop working, for when a link reached people who should not sign up. */
export async function newInviteLink() {
  const member = await requireStaff();
  await rotateInviteCode(getDb(), member.academyId);
  revalidatePath('/professor/alunos');
}
