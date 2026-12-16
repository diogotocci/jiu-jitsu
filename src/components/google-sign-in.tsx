'use client';

import { useState } from 'react';
import { rememberInvite } from '@/app/convite/[code]/actions';
import { authClient } from '@/lib/auth-client';

/** With `inviteCode`, the code is kept in a cookie so Google may create an account for a new student. */
export function GoogleSignIn({ inviteCode }: { inviteCode?: string }) {
  const [isPending, setIsPending] = useState(false);

  async function signIn() {
    setIsPending(true);
    if (inviteCode) await rememberInvite(inviteCode);
    const back = inviteCode ? `/convite/${inviteCode}` : '/';
    await authClient.signIn.social({
      provider: 'google',
      callbackURL: back,
      errorCallbackURL: inviteCode ? `${back}?erro=1` : '/entrar?erro=sem-cadastro',
    });
  }

  return (
    <button type="button" className="button" onClick={signIn} disabled={isPending}>
      {isPending ? 'Abrindo o Google...' : 'Entrar com Google'}
    </button>
  );
}
