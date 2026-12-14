import type { FormState } from '@/app/professor/actions';
import { ActionForm } from '@/components/action-form';
import { FEEDBACK_KIND_LABELS, FEEDBACK_KINDS } from '@/domain/feedback';

export function FeedbackForm({
  action,
  students,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  students: { id: string; name: string }[];
}) {
  return (
    <ActionForm action={action} submitLabel="Enviar feedback" savedMessage="Feedback enviado." resetOnSuccess>
      <label className="field">
        Aluno
        <select name="studentId" required defaultValue="">
          <option value="" disabled>
            Escolha o aluno
          </option>
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>
          ))}
        </select>
      </label>
      <fieldset className="kind-picker">
        <legend className="sr-only">Tipo</legend>
        {FEEDBACK_KINDS.map((kind) => (
          <label key={kind} className={`kind kind-${kind}`}>
            <input type="radio" name="kind" value={kind} required defaultChecked={kind === 'positive'} />
            {FEEDBACK_KIND_LABELS[kind]}
          </label>
        ))}
      </fieldset>
      <label className="field">
        Feedback
        <textarea name="body" rows={3} maxLength={1000} required />
        <span className="muted">O aluno não vê quem escreveu. O feedback some 7 dias depois.</span>
      </label>
    </ActionForm>
  );
}
