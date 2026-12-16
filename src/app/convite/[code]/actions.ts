'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import type { FormState } from '@/app/professor/actions';
import { getDb } from '@/db/client';
import { auth } from '@/lib/auth';
import { findAcademyByInvite, INVITE_COOKIE, requestToJoin, selfSignupInput } from '@/server/invites';

/** Keeps the invite code for the Google round trip, so the sign-in hook lets a new e-mail create an account. */
export async function rememberInvite(code: string) {
  if (!(await findAcademyByInvite(getDb(), code))) return;
  (await cookies()).set(INVITE_COOKIE, code, { httpOnly: true, sameSite: 'lax', secure: true, maxAge: 60 * 60, path: '/' });
}

export async function signUp(code: string, _state: FormState, formData: FormData): Promise<FormState> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { error: 'Entre com o Google de novo para continuar.' };
  const text = (name: string) => String(formData.get(name) ?? '');
  const parsed = selfSignupInput.safeParse({
    name: text('name'),
    nickname: text('nickname'),
    birthDate: text('birthDate'),
    phone: text('phone'),
    emergencyContact: text('emergencyContact'),
    healthNotes: text('healthNotes'),
    belt: text('belt'),
    degree: text('degree'),
    degreeSince: text('degreeSince'),
    cameFromOtherAcademy: formData.get('cameFromOtherAcademy') === 'on',
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const result = await requestToJoin(getDb(), { code, email: session.user.email, input: parsed.data });
  if (result === 'invalid-code') return { error: 'Esse link não vale mais. Peça um novo ao professor.' };
  (await cookies()).delete(INVITE_COOKIE);
  redirect('/aluno');
}
