'use client';

import { useActionState } from 'react';
import { addExtraClass, type FormState } from '@/app/professor/actions';

export function ExtraClassForm({ date }: { date: string }) {
  const [state, action, isPending] = useActionState<FormState, FormData>(addExtraClass, {});

  return (
    <details className="notice">
      <summary>Lançar aula fora da grade</summary>
      <form action={action} className="form" style={{ marginTop: 12 }}>
        <input type="hidden" name="date" value={date} />
        <div className="field-row">
          <label className="field">
            Horário
            <input type="time" name="startTime" required />
          </label>
          <label className="field">
            Aula
            <input name="title" placeholder="Particular, open mat..." required />
          </label>
        </div>
        {state.error ? <p className="error">{state.error}</p> : null}
        <button className="button" disabled={isPending}>
          Lançar aula
        </button>
      </form>
    </details>
  );
}
