import { ActionForm } from '@/components/action-form';
import { getDb } from '@/db/client';
import { getProgressRules } from '@/server/progress';
import { requireTeacher } from '@/server/session';
import { saveRules } from './actions';

const ADULT_BELTS = [
  ['white', 'Branca para azul'],
  ['blue', 'Azul para roxa'],
  ['purple', 'Roxa para marrom'],
  ['brown', 'Marrom para preta'],
] as const;

export default async function RulesPage() {
  const member = await requireTeacher();
  const rules = await getProgressRules(getDb(), member.academyId);

  return (
    <section className="section">
      <h1>Regras da barra</h1>
      <p className="muted">
        A barra mostra o caminho até o próximo grau. Nas faixas adultas, cada grau pede um quarto das aulas mínimas da faixa. A barra cai 1
        aula a cada 2 semanas sem treinar.
      </p>
      <ActionForm action={saveRules} submitLabel="Salvar regras">
        <h2>Aulas mínimas por faixa (adulto)</h2>
        {ADULT_BELTS.map(([belt, label]) => (
          <label key={belt} className="field">
            {label}
            <input type="number" name={belt} min={1} max={1000} required defaultValue={rules.classesPerBelt[belt]} />
          </label>
        ))}
        <h2>Kids</h2>
        <label className="field">
          Aulas por grau
          <input type="number" name="kidsClassesPerDegree" min={1} max={1000} required defaultValue={rules.kidsClassesPerDegree} />
          <span className="muted">Vale para alunos com menos de 16 anos e para as faixas kids.</span>
        </label>
      </ActionForm>
    </section>
  );
}
