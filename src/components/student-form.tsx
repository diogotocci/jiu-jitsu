'use client';

import { useActionState } from 'react';
import type { FormState } from '@/app/professor/actions';
import { BELTS, MAX_DEGREE } from '@/domain/belts';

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
        E-mail para entrar no app
        <input type="email" name="email" defaultValue={values.email} required autoComplete="off" />
        <span className="muted">O e-mail do Google do aluno. Para crianças, o do responsável.</span>
      </label>
      <div className="field-row">
        <label className="field">
          Faixa
          <select name="belt" defaultValue={values.belt}>
            <optgroup label="Adulto">
              {BELTS.filter((belt) => belt.group === 'adult').map((belt) => (
                <option key={belt.id} value={belt.id}>
                  {belt.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Kids">
              {BELTS.filter((belt) => belt.group === 'kids').map((belt) => (
                <option key={belt.id} value={belt.id}>
                  {belt.label}
                </option>
              ))}
            </optgroup>
          </select>
        </label>
        <label className="field">
          Grau
          <select name="degree" defaultValue={values.degree}>
            {Array.from({ length: MAX_DEGREE + 1 }, (_, degree) => (
              <option key={degree} value={degree}>
                {degree === 0 ? 'Sem grau' : `${degree}º grau`}
              </option>
            ))}
          </select>
        </label>
      </div>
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
