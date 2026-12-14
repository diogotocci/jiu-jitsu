import { ActionForm } from '@/components/action-form';
import { addSlot } from '@/app/professor/grade/actions';
import { WEEKDAY_NAMES } from '@/domain/dates';

export function SlotForm() {
  return (
    <ActionForm action={addSlot} submitLabel="Adicionar à grade" savedMessage="Aula adicionada." resetOnSuccess>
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
    </ActionForm>
  );
}
