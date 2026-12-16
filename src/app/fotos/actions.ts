'use server';

import { revalidatePath } from 'next/cache';
import type { FormState } from '@/app/professor/actions';
import { getDb } from '@/db/client';
import { photoAcademyFor } from '@/server/photo-access';
import { photoInput, removePhoto, savePhoto } from '@/server/photos';
import { getViewer } from '@/server/session';

/** Saves the photo already shrunk by the browser, or removes it when `dataUrl` is null. */
export async function updatePhoto(studentId: string, dataUrl: string | null): Promise<FormState> {
  const academyId = photoAcademyFor(await getViewer(), studentId);
  if (!academyId) return { error: 'Entre de novo para trocar a foto.' };
  const db = getDb();
  if (dataUrl === null) {
    await removePhoto(db, { academyId, studentId });
  } else {
    const parsed = photoInput.safeParse(dataUrl);
    if (!parsed.success) return { error: parsed.error.issues[0].message };
    if (!(await savePhoto(db, { academyId, studentId, dataUrl: parsed.data }))) return { error: 'Aluno não encontrado.' };
  }
  revalidatePath('/', 'layout');
  return { ok: true };
}
