import { ActionForm } from '@/components/action-form';
import { addExtraClass } from '@/app/professor/actions';
import { ClassPlaceFields } from '@/components/class-place-fields';

export function ExtraClassForm({ date, ...place }: { date: string; team: { id: string; name: string }[]; locations: string[] }) {
  return (
    <details className="notice">
      <summary>Lançar aula fora da grade</summary>
      <div style={{ marginTop: 12 }}>
        <ActionForm action={addExtraClass} submitLabel="Lançar aula">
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
          <ClassPlaceFields {...place} />
        </ActionForm>
      </div>
    </details>
  );
}
