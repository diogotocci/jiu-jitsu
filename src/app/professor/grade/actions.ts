'use server';

import { revalidatePath } from 'next/cache';
import { getDb } from '@/db/client';
import { createSlot, deleteSlot, slotInput } from '@/server/schedule';
import { requireTeacher } from '@/server/session';
import type { FormState } from '../actions';

export async function addSlot(_state: FormState, formData: FormData): Promise<FormState> {
  const member = await requireTeacher();
  const parsed = slotInput.safeParse({
    weekday: formData.get('weekday'),
    startTime: formData.get('startTime'),
    title: formData.get('title'),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  await createSlot(getDb(), member.academyId, parsed.data);
  revalidatePath('/professor/grade');
  return { ok: true };
}

/** Removing a weekly class keeps the attendance of classes that already happened. */
export async function removeSlot(slotId: string) {
  const member = await requireTeacher();
  await deleteSlot(getDb(), member.academyId, slotId);
  revalidatePath('/professor/grade');
}
