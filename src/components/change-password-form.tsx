'use client';

import { useState, type FormEvent } from 'react';
import { authClient } from '@/lib/auth-client';
import { MIN_PASSWORD_LENGTH } from '@/domain/password';

export function ChangePasswordForm() {
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const newPassword = String(data.get('newPassword'));
    if (newPassword !== data.get('confirmPassword')) {
      setMessage({ text: 'A confirmação não bate com a nova senha.', isError: true });
      return;
    }
    setIsPending(true);
    const { error } = await authClient.changePassword({
      currentPassword: String(data.get('currentPassword')),
      newPassword,
      revokeOtherSessions: true,
    });
    setIsPending(false);
    if (error) {
      setMessage({
        text: error.code === 'INVALID_PASSWORD' ? 'A senha atual está errada.' : 'Não deu para trocar a senha. Tente de novo.',
        isError: true,
      });
      return;
    }
    form.reset();
    setMessage({ text: 'Senha trocada. Os outros aparelhos foram desconectados.', isError: false });
  }

  return (
    <form onSubmit={changePassword} className="form">
      <label className="field">
        Senha atual
        <input type="password" name="currentPassword" autoComplete="current-password" required />
      </label>
      <label className="field">
        Nova senha
        <input type="password" name="newPassword" autoComplete="new-password" minLength={MIN_PASSWORD_LENGTH} required />
        <span className="muted">Pelo menos {MIN_PASSWORD_LENGTH} caracteres.</span>
      </label>
      <label className="field">
        Confirme a nova senha
        <input type="password" name="confirmPassword" autoComplete="new-password" minLength={MIN_PASSWORD_LENGTH} required />
      </label>
      {message ? (
        <p className={message.isError ? 'error' : 'muted'} role={message.isError ? 'alert' : 'status'}>
          {message.text}
        </p>
      ) : null}
      <button className="button" disabled={isPending}>
        {isPending ? 'Trocando...' : 'Trocar senha'}
      </button>
    </form>
  );
}
