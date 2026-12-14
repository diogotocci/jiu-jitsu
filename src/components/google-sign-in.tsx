'use client';

import { useState } from 'react';
import { authClient } from '@/lib/auth-client';

export function GoogleSignIn() {
  const [isPending, setIsPending] = useState(false);

  async function signIn() {
    setIsPending(true);
    await authClient.signIn.social({ provider: 'google', callbackURL: '/', errorCallbackURL: '/entrar?erro=sem-cadastro' });
  }

  return (
    <button type="button" className="button" onClick={signIn} disabled={isPending}>
      {isPending ? 'Abrindo o Google...' : 'Entrar com Google'}
    </button>
  );
}
