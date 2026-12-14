'use client';

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from 'react';
import type { FormState } from '@/app/professor/actions';

/** A form bound to a server action that reports errors and confirms the save, for simple edit forms. */
export function ActionForm({
  action,
  submitLabel,
  savedMessage = 'Salvo.',
  resetOnSuccess = false,
  children,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  submitLabel: string;
  savedMessage?: string;
  resetOnSuccess?: boolean;
  children: React.ReactNode;
}) {
  const [state, formAction, isPending] = useActionState(action, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok && resetOnSuccess) formRef.current?.reset();
  }, [state, resetOnSuccess]);

  // Submitting by hand instead of <form action>: React resets a form after its action, which would wipe what
  // the teacher typed when the server answers with an error.
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <form ref={formRef} onSubmit={submit} className="form">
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
