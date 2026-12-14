'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { authClient } from '@/lib/auth-client';

export function SignInForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [isPending, setIsPending] = useState(false);

  // onSubmit instead of a form action: a form action would clear the fields after a failed attempt.
  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setIsPending(true);
    setError('');
    const { error: signInError } = await authClient.signIn.email({
      email: String(formData.get('email')).trim().toLowerCase(),
      password: String(formData.get('password')),
    });
    if (signInError) {
      setError(signInError.status === 429 ? 'Muitas tentativas. Espere um minuto e tente de novo.' : 'E-mail ou senha incorretos.');
      setIsPending(false);
      return;
    }
    router.replace('/professor');
  }

  return (
    <form onSubmit={signIn} className="form signin-form">
      <label className="field">
        E-mail
        <input type="email" name="email" autoComplete="username" required />
      </label>
      <label className="field">
        Senha
        <input type="password" name="password" autoComplete="current-password" required />
      </label>
      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="button" disabled={isPending}>
        {isPending ? 'Entrando...' : 'Entrar'}
      </button>
    </form>
  );
}
