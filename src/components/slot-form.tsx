'use client';

import { useActionState } from 'react';
import type { FormState } from '@/app/professor/actions';
import { addSlot } from '@/app/professor/grade/actions';
import { WEEKDAY_NAMES } from '@/domain/dates';

export function SlotForm() {
  const [state, action, isPending] = useActionState<FormState, FormData>(addSlot, {});

  return (
    <form action={action} className="form">
      <div className="field-row">
        <label className="field">
          Dia
          <select name="weekday" defaultValue="1">
            {WEEKDAY_NAMES.map((name, weekday) => (
              <option key={name} value={weekday}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Horário
          <input type="time" name="startTime" required />
        </label>
      </div>
      <label className="field">
        Aula
        <input name="title" placeholder="Gi adulto, Kids, No-gi..." required />
      </label>
      {state.error ? <p className="error">{state.error}</p> : null}
      <button className="button" disabled={isPending}>
        Adicionar à grade
      </button>
    </form>
  );
}
