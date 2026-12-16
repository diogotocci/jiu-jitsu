'use server';

import { revalidatePath } from 'next/cache';
import type { FormState } from '@/app/professor/actions';
import { getDb } from '@/db/client';
import { replyInput, replyToFeedback } from '@/server/feedback';
import { getViewer } from '@/server/session';

/** A student (or guardian) answers one of their feedbacks. Leaving the text empty removes the answer. */
export async function replyFeedback(feedbackId: string, _state: FormState, formData: FormData): Promise<FormState> {
  const viewer = await getViewer();
  if (!viewer || viewer.kind === 'unknown' || viewer.kind === 'pending') return { error: 'Entre de novo para responder.' };
  const parsed = replyInput.safeParse(String(formData.get('reply') ?? ''));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const saved = await replyToFeedback(getDb(), {
    studentIds: viewer.students.map((student) => student.id),
    feedbackId,
    reply: parsed.data,
    now: new Date(),
  });
  if (!saved) return { error: 'Esse feedback não está mais disponível.' };
  revalidatePath('/aluno');
  return { ok: true };
}
