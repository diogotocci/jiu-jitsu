import { ActionForm } from '@/components/action-form';
import { RankFields } from '@/components/rank-fields';
import { describeRank, MAX_DEGREE } from '@/domain/belts';
import { formatShortDate } from '@/domain/dates';
import { promote, saveComments, saveProgressAdjustment, toggleInjuryPause } from '@/app/professor/alunos/[id]/actions';

type Student = {
  id: string;
  belt: string;
  degree: number;
  progressAdjustment: number;
  progressLockedPercent: number | null;
  injuryPausedSince: string | null;
  improvementNotes: string | null;
  strengthNotes: string | null;
  studySuggestions: string | null;
  internalNotes: string | null;
};

/** Teacher controls for the bar: bonus or discount in classes, and the lock (requirements 3.8). */
export function ProgressAdjustmentForm({ student, goal }: { student: Student; goal: number | null }) {
  return (
    <section className="section">
      <h2>Ajustar a barra</h2>
      <p className="muted">
        {goal ? `Meta deste grau: ${goal} aulas. ` : 'Faixa preta não tem meta de aulas. '}A barra cai 1 aula a cada 2 semanas sem treinar.
      </p>
      <ActionForm action={saveProgressAdjustment.bind(null, student.id)} submitLabel="Salvar ajuste">
        <label className="field">
          Bônus em aulas
          <input type="number" name="adjustment" step={1} defaultValue={student.progressAdjustment} />
          <span className="muted">Use um número negativo para descontar aulas.</span>
        </label>
        <label className="check">
          <input type="checkbox" name="isLocked" defaultChecked={student.progressLockedPercent !== null} />
          Travar a barra no valor atual (por exemplo, enquanto um ponto a melhorar estiver pendente)
        </label>
      </ActionForm>
      <form action={toggleInjuryPause.bind(null, student.id, !student.injuryPausedSince)}>
        <button className="button ghost">{student.injuryPausedSince ? 'Encerrar pausa por lesão' : 'Pausar a barra por lesão'}</button>
      </form>
    </section>
  );
}

export function PromotionForm({
  student,
  history,
}: {
  student: Student;
  history: { id: string; belt: string; degree: number; date: string; by: string | null }[];
}) {
  return (
    <section className="section">
      <h2>Graduar</h2>
      <ActionForm action={promote.bind(null, student.id)} submitLabel="Graduar" savedMessage="Graduação registrada.">
        <RankFields belt={student.belt} degree={Math.min(student.degree + 1, MAX_DEGREE)} />
        <span className="muted">A barra recomeça do zero no novo grau.</span>
      </ActionForm>
      {history.length ? (
        <ul className="list">
          {history.map((item) => (
            <li key={item.id} className="row">
              <span className="grow">{describeRank(item.belt, item.degree)}</span>
              <span className="muted">
                {formatShortDate(item.date)}
                {item.by ? `, por ${item.by}` : ''}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

/** Fixed comments the teacher rewrites over time, plus internal notes only staff see (requirements 3.5, 3.6). */
export function FixedCommentsForm({ student }: { student: Student }) {
  const fields = [
    ['improvementNotes', 'Pontos a melhorar', student.improvementNotes],
    ['strengthNotes', 'Pontos positivos', student.strengthNotes],
    ['studySuggestions', 'Sugestões de estudo (vídeos e técnicas)', student.studySuggestions],
    ['internalNotes', 'Notas internas (só professores veem)', student.internalNotes],
  ] as const;

  return (
    <section className="section">
      <h2>Comentários fixos</h2>
      <ActionForm action={saveComments.bind(null, student.id)} submitLabel="Salvar comentários">
        {fields.map(([name, label, value]) => (
          <label key={name} className="field">
            {label}
            <textarea name={name} rows={4} maxLength={4000} defaultValue={value ?? ''} />
          </label>
        ))}
      </ActionForm>
    </section>
  );
}
