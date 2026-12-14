'use server';

import { revalidatePath } from 'next/cache';
import { getDb } from '@/db/client';
import { auth } from '@/lib/auth';
import { requireTeacher } from '@/server/session';
import { addStaffMember, passwordInput, removeStaffMember, setStaffPassword, staffInput } from '@/server/staff';
import type { FormState } from '../actions';

export async function addMember(_state: FormState, formData: FormData): Promise<FormState> {
  const member = await requireTeacher();
  const parsed = staffInput.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    role: formData.get('role'),
    password: formData.get('password'),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const result = await addStaffMember(getDb(), auth, { academyId: member.academyId, input: parsed.data });
  if (result === 'duplicate') return { error: 'Esse e-mail já está na equipe.' };
  revalidatePath('/professor/equipe');
  return { ok: true };
}

export async function resetPassword(staffId: string, _state: FormState, formData: FormData): Promise<FormState> {
  const member = await requireTeacher();
  const password = passwordInput.safeParse(formData.get('password'));
  if (!password.success) return { error: password.error.issues[0].message };
  const updated = await setStaffPassword(getDb(), auth, { academyId: member.academyId, staffId, password: password.data });
  return updated ? { ok: true } : { error: 'Pessoa não encontrada na equipe.' };
}

export async function removeMember(staffId: string) {
  const member = await requireTeacher();
  // The teacher cannot remove themselves and lock everyone out of the team screen.
  if (staffId === member.id) throw new Error('Staff members cannot remove themselves');
  await removeStaffMember(getDb(), { academyId: member.academyId, staffId });
  revalidatePath('/professor/equipe');
}
