'use server';

import { revalidatePath } from 'next/cache';
import { getDb } from '@/db/client';
import { progressRulesInput, saveProgressRules } from '@/server/progress';
import { requireTeacher } from '@/server/session';
import type { FormState } from '../actions';

export async function saveRules(_state: FormState, formData: FormData): Promise<FormState> {
  const member = await requireTeacher();
  const parsed = progressRulesInput.safeParse({
    classesPerBelt: {
      white: formData.get('white'),
      blue: formData.get('blue'),
      purple: formData.get('purple'),
      brown: formData.get('brown'),
    },
    kidsClassesPerDegree: formData.get('kidsClassesPerDegree'),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  await saveProgressRules(getDb(), member.academyId, parsed.data);
  revalidatePath('/professor', 'layout');
  return { ok: true };
}
