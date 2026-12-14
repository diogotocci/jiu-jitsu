'use client';

import { useActionState } from 'react';
import type { FormState } from '@/app/professor/actions';

/** A form bound to a server action that reports errors and confirms the save, for simple edit forms. */
export function ActionForm({
  action,
  submitLabel,
  savedMessage = 'Salvo.',
  children,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  submitLabel: string;
  savedMessage?: string;
  children: React.ReactNode;
}) {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <form action={formAction} className="form">
      {children}
      {state.error ? <p className="error">{state.error}</p> : null}
      <div className="row-actions">
        <button className="button" disabled={isPending}>
          {isPending ? 'Salvando...' : submitLabel}
        </button>
        <span role="status" className="muted">
          {state.ok && !isPending ? savedMessage : ''}
        </span>
      </div>
    </form>
  );
}
