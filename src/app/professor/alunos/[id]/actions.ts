'use server';

import { revalidatePath } from 'next/cache';
import { dateInTimeZone } from '@/domain/dates';
import { getDb } from '@/db/client';
import { setInjuryPause } from '@/server/engagement';
import {
  adjustProgress,
  fixedCommentsInput,
  promoteStudent,
  promotionInput,
  saveFixedComments,
  setProgressPercent,
} from '@/server/progress';
import { requireStaff } from '@/server/session';
import { z } from 'zod';
import type { FormState } from '../../actions';

const text = (formData: FormData, name: string) => String(formData.get(name) ?? '');

function done(studentId: string): FormState {
  revalidatePath(`/professor/alunos/${studentId}`);
  revalidatePath('/professor/alunos');
  return { ok: true };
}

export async function saveComments(studentId: string, _state: FormState, formData: FormData): Promise<FormState> {
  const member = await requireStaff();
  const parsed = fixedCommentsInput.safeParse({
    improvementNotes: text(formData, 'improvementNotes'),
    strengthNotes: text(formData, 'strengthNotes'),
    studySuggestions: text(formData, 'studySuggestions'),
    internalNotes: text(formData, 'internalNotes'),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  await saveFixedComments(getDb(), member.academyId, studentId, parsed.data);
  return done(studentId);
}

const adjustmentInput = z.coerce.number().int('Use um número inteiro de aulas').min(-500).max(500);

export async function saveProgressAdjustment(studentId: string, _state: FormState, formData: FormData): Promise<FormState> {
  const member = await requireStaff();
  const adjustment = adjustmentInput.safeParse(text(formData, 'adjustment') || '0');
  if (!adjustment.success) return { error: adjustment.error.issues[0].message };
  await adjustProgress(getDb(), {
    academyId: member.academyId,
    studentId,
    today: dateInTimeZone(new Date()),
    adjustment: adjustment.data,
    isLocked: formData.get('isLocked') === 'on',
  });
  return done(studentId);
}

export async function promote(studentId: string, _state: FormState, formData: FormData): Promise<FormState> {
  const member = await requireStaff();
  const parsed = promotionInput.safeParse({ belt: text(formData, 'belt'), degree: text(formData, 'degree') });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const promoted = await promoteStudent(getDb(), {
    academyId: member.academyId,
    studentId,
    promotedBy: member.id,
    date: dateInTimeZone(new Date()),
    ...parsed.data,
  });
  if (!promoted) return { error: 'Escolha um grau ou faixa acima do atual.' };
  return done(studentId);
}

/** Starts or ends an injury pause: the bar stays where it is and the student leaves the missing list. */
export async function toggleInjuryPause(studentId: string, paused: boolean) {
  const member = await requireStaff();
  await setInjuryPause(getDb(), { academyId: member.academyId, studentId, paused, today: dateInTimeZone(new Date()) });
  done(studentId);
  revalidatePath('/professor');
}

/** The teacher dragged the bar: the server turns the percentage into bonus classes. */
export async function dragProgress(studentId: string, percent: number): Promise<FormState> {
  const member = await requireStaff();
  if (!Number.isInteger(percent) || percent < 0 || percent > 100) return { error: 'Valor inválido.' };
  const saved = await setProgressPercent(getDb(), { academyId: member.academyId, studentId, today: dateInTimeZone(new Date()), percent });
  if (!saved) return { error: 'Esse aluno não tem barra.' };
  return done(studentId);
}
