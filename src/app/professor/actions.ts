'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { canRecordAttendance } from '@/domain/attendance';
import { dateInTimeZone } from '@/domain/dates';
import { getDb } from '@/db/client';
import { saveAttendance } from '@/server/attendance';
import { addFeedback, deleteFeedback, feedbackInput } from '@/server/feedback';
import { createExtraSession, getSession, openScheduledSession, sessionInput } from '@/server/schedule';
import { requireStaff } from '@/server/session';

export type FormState = { error?: string; ok?: boolean };

const text = (formData: FormData, name: string) => String(formData.get(name) ?? '');

function assertRecordable(date: string) {
  if (!canRecordAttendance(date, dateInTimeZone(new Date()))) {
    throw new Error('Attendance window closed for this class date');
  }
}

export async function openClass(formData: FormData) {
  const member = await requireStaff();
  const date = text(formData, 'date');
  assertRecordable(date);
  const sessionId = await openScheduledSession(getDb(), member.academyId, text(formData, 'slotId'), date);
  if (!sessionId) throw new Error('Class not found for this date');
  redirect(`/professor/aula/${sessionId}`);
}

export async function addExtraClass(_state: FormState, formData: FormData): Promise<FormState> {
  const member = await requireStaff();
  const parsed = sessionInput.safeParse({
    date: text(formData, 'date'),
    startTime: text(formData, 'startTime'),
    title: text(formData, 'title'),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (!canRecordAttendance(parsed.data.date, dateInTimeZone(new Date()))) {
    return { error: 'Só dá para lançar aulas de hoje até 7 dias atrás.' };
  }
  const sessionId = await createExtraSession(getDb(), member.academyId, parsed.data);
  redirect(`/professor/aula/${sessionId}`);
}

async function requireOpenSession(sessionId: string) {
  const member = await requireStaff();
  const session = await getSession(getDb(), member.academyId, sessionId);
  if (!session) throw new Error('Class session not found');
  assertRecordable(session.date);
  return { member, session };
}

export async function recordAttendance(sessionId: string, _state: FormState, formData: FormData): Promise<FormState> {
  const { member } = await requireOpenSession(sessionId);
  const studentIds = formData.getAll('studentId').map(String);
  await saveAttendance(getDb(), { academyId: member.academyId, sessionId, studentIds, recordedBy: member.id });
  revalidatePath(`/professor/aula/${sessionId}`);
  return { ok: true };
}

export async function giveFeedback(sessionId: string, _state: FormState, formData: FormData): Promise<FormState> {
  const { member } = await requireOpenSession(sessionId);
  const parsed = feedbackInput.safeParse({
    studentId: text(formData, 'studentId'),
    kind: text(formData, 'kind'),
    body: text(formData, 'body'),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const added = await addFeedback(getDb(), {
    academyId: member.academyId,
    sessionId,
    authorId: member.id,
    input: parsed.data,
  });
  if (!added) return { error: 'Aluno não encontrado.' };
  revalidatePath(`/professor/aula/${sessionId}`);
  return { ok: true };
}

export async function removeFeedback(sessionId: string, formData: FormData) {
  await requireOpenSession(sessionId);
  await deleteFeedback(getDb(), sessionId, text(formData, 'feedbackId'));
  revalidatePath(`/professor/aula/${sessionId}`);
}
