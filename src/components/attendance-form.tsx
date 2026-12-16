'use client';

import { useActionState, useState } from 'react';
import type { FormState } from '@/app/professor/actions';
import { Avatar } from '@/components/avatar';

type Option = { id: string; name: string; detail: string; photoUpdatedAt: Date | null };

export function AttendanceForm({
  action,
  students,
  presentIds,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  students: Option[];
  presentIds: string[];
}) {
  const [state, formAction, isPending] = useActionState(action, {});
  const [search, setSearch] = useState('');
  const [checked, setChecked] = useState(() => new Set(presentIds));
  const needle = search.trim().toLowerCase();

  function toggle(id: string) {
    setChecked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <form action={formAction} className="form">
      <label className="field">
        <span className="sr-only">Buscar aluno</span>
        <input type="search" placeholder="Buscar aluno" value={search} onChange={(event) => setSearch(event.target.value)} />
      </label>
      <ul className="list">
        {students.map((student) => (
          <li key={student.id} hidden={needle !== '' && !student.name.toLowerCase().includes(needle)}>
            <label className="row check">
              <input
                type="checkbox"
                name="studentId"
                value={student.id}
                checked={checked.has(student.id)}
                onChange={() => toggle(student.id)}
              />
              <Avatar student={student} />
              <span className="grow">
                {student.name}
                <span className="muted"> {student.detail}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="sticky-actions">
        <button className="button" disabled={isPending}>
          {isPending ? 'Salvando...' : `Salvar presença (${checked.size})`}
        </button>
        <span role="status" className="muted">
          {state.ok && !isPending ? 'Presença salva.' : ''}
        </span>
      </div>
    </form>
  );
}
