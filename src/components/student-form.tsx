'use client';

import { useActionState } from 'react';
import type { FormState } from '@/app/professor/actions';
import { RankFields } from '@/components/rank-fields';

export type StudentFormValues = {
  name: string;
  nickname: string | null;
  email: string;
  birthDate: string | null;
  phone: string | null;
  emergencyContact: string | null;
  healthNotes: string | null;
  belt: string;
  degree: number;
  degreeSince: string;
  cameFromOtherAcademy: boolean;
};

export function StudentForm({
  action,
  values,
  submitLabel,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  values: StudentFormValues;
  submitLabel: string;
}) {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <form action={formAction} className="form">
      <label className="field">
        Nome
        <input name="name" defaultValue={values.name} required autoComplete="off" />
      </label>
      <label className="field">
        Apelido
        <input name="nickname" defaultValue={values.nickname ?? ''} autoComplete="off" />
      </label>
      <label className="field">
        E-mail
        <input type="email" name="email" defaultValue={values.email} required autoComplete="off" />
        <span className="muted">Para crianças, o do responsável.</span>
      </label>
      <RankFields belt={values.belt} degree={values.degree} />
      <label className="field">
        No grau atual desde
        <input type="date" name="degreeSince" defaultValue={values.degreeSince} required />
        <span className="muted">As presenças do grau atual contam a partir dessa data.</span>
      </label>
      <label className="check">
        <input type="checkbox" name="cameFromOtherAcademy" defaultChecked={values.cameFromOtherAcademy} />
        Veio de outra academia
      </label>
      <div className="field-row">
        <label className="field">
          Nascimento
          <input type="date" name="birthDate" defaultValue={values.birthDate ?? ''} />
        </label>
        <label className="field">
          Telefone
          <input type="tel" name="phone" defaultValue={values.phone ?? ''} />
        </label>
      </div>
      <label className="field">
        Contato de emergência
        <input name="emergencyContact" defaultValue={values.emergencyContact ?? ''} />
      </label>
      <label className="field">
        Saúde e lesões
        <textarea name="healthNotes" rows={3} defaultValue={values.healthNotes ?? ''} />
      </label>
      {state.error ? <p className="error">{state.error}</p> : null}
      <button className="button" disabled={isPending}>
        {isPending ? 'Salvando...' : submitLabel}
      </button>
    </form>
  );
}
