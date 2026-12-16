import type { FormState } from '@/app/professor/actions';
import { ActionForm } from '@/components/action-form';
import { RankFields } from '@/components/rank-fields';

export type StudentFormValues = {
  name: string;
  nickname: string | null;
  email: string;
  birthDate: string | null;
  phone: string | null;
  emergencyContact: string | null;
  healthNotes: string | null;
  healthPlan: string | null;
  guardianName: string | null;
  weightKg: number | null;
  academyStartDate: string | null;
  bjjStartDate: string | null;
  previousAcademy: string | null;
  goal: string | null;
  trainingsPerWeek: number | null;
  belt: string;
  degree: number;
  degreeSince: string;
  cameFromOtherAcademy: boolean;
};

/** Blank form for a new student, starting today at white belt. */
export function emptyStudent(today: string, name = ''): StudentFormValues {
  return {
    name,
    nickname: null,
    email: '',
    birthDate: null,
    phone: null,
    emergencyContact: null,
    healthNotes: null,
    healthPlan: null,
    guardianName: null,
    weightKg: null,
    academyStartDate: today,
    bjjStartDate: null,
    previousAcademy: null,
    goal: null,
    trainingsPerWeek: null,
    belt: 'white',
    degree: 0,
    degreeSince: today,
    cameFromOtherAcademy: false,
  };
}

export function StudentForm({
  action,
  values,
  submitLabel,
  canEditHealth,
  isSignup = false,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  values: StudentFormValues;
  submitLabel: string;
  canEditHealth: boolean;
  /** The student fills the form on the invite page: no e-mail (it comes from Google) and the basics required. */
  isSignup?: boolean;
}) {
  return (
    <ActionForm action={action} submitLabel={submitLabel}>
      <label className="field">
        Nome
        <input name="name" defaultValue={values.name} required autoComplete="off" />
      </label>
      <label className="field">
        Apelido
        <input name="nickname" defaultValue={values.nickname ?? ''} autoComplete="off" />
      </label>
      {isSignup ? null : (
        <label className="field">
          E-mail
          <input type="email" name="email" defaultValue={values.email} required autoComplete="off" />
          <span className="muted">Para crianças, o do responsável.</span>
        </label>
      )}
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
      <label className="field">
        Academia anterior
        <input name="previousAcademy" defaultValue={values.previousAcademy ?? ''} />
      </label>
      <div className="field-row">
        <label className="field">
          Começou na academia
          <input type="date" name="academyStartDate" defaultValue={values.academyStartDate ?? ''} />
        </label>
        <label className="field">
          Começou no jiu-jitsu
          <input type="date" name="bjjStartDate" defaultValue={values.bjjStartDate ?? ''} />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          Nascimento
          <input type="date" name="birthDate" defaultValue={values.birthDate ?? ''} required={isSignup} />
        </label>
        <label className="field">
          Telefone (WhatsApp)
          <input type="tel" name="phone" defaultValue={values.phone ?? ''} required={isSignup} />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          Peso (kg)
          <input type="number" inputMode="numeric" name="weightKg" min={10} max={250} defaultValue={values.weightKg ?? ''} />
        </label>
        <label className="field">
          Treinos por semana
          <input type="number" inputMode="numeric" name="trainingsPerWeek" min={1} max={14} defaultValue={values.trainingsPerWeek ?? ''} />
        </label>
      </div>
      <label className="field">
        Responsável (menores de idade)
        <input name="guardianName" defaultValue={values.guardianName ?? ''} />
      </label>
      <label className="field">
        Contato de emergência
        <input name="emergencyContact" defaultValue={values.emergencyContact ?? ''} required={isSignup} />
      </label>
      <label className="field">
        Objetivo no jiu-jitsu
        <textarea name="goal" rows={2} defaultValue={values.goal ?? ''} />
      </label>
      {canEditHealth ? (
        <>
          <label className="field">
            Saúde e lesões
            <textarea name="healthNotes" rows={3} defaultValue={values.healthNotes ?? ''} />
            {isSignup ? <span className="muted">Lesões, cirurgias ou problemas de saúde, se tiver.</span> : null}
          </label>
          <label className="field">
            Plano de saúde e onde levar numa emergência
            <input name="healthPlan" defaultValue={values.healthPlan ?? ''} />
          </label>
        </>
      ) : (
        <div className="field">
          Saúde (só o professor edita)
          <p className="fixed-comment">{values.healthNotes ?? 'Nada informado.'}</p>
          <p className="fixed-comment">{values.healthPlan ?? 'Plano de saúde não informado.'}</p>
        </div>
      )}
    </ActionForm>
  );
}
