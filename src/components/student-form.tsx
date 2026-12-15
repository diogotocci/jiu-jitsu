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
  belt: string;
  degree: number;
  degreeSince: string;
  cameFromOtherAcademy: boolean;
};

export function StudentForm({
  action,
  values,
  submitLabel,
  canEditHealth,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  values: StudentFormValues;
  submitLabel: string;
  canEditHealth: boolean;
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
      {canEditHealth ? (
        <label className="field">
          Saúde e lesões
          <textarea name="healthNotes" rows={3} defaultValue={values.healthNotes ?? ''} />
        </label>
      ) : (
        <div className="field">
          Saúde e lesões (só o professor edita)
          <p className="fixed-comment">{values.healthNotes ?? 'Nada informado.'}</p>
        </div>
      )}
    </ActionForm>
  );
}
