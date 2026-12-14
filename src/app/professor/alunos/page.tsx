import Link from 'next/link';
import { describeRank } from '@/domain/belts';
import { getDb } from '@/db/client';
import { requireTeacher } from '@/server/session';
import { listStudents } from '@/server/students';

export default async function StudentsPage({ searchParams }: { searchParams: Promise<{ q?: string; aba?: string }> }) {
  const member = await requireTeacher();
  const { q = '', aba } = await searchParams;
  const archived = aba === 'inativos';
  const students = await listStudents(getDb(), { academyId: member.academyId, archived, search: q });

  return (
    <section className="section">
      <div className="row">
        <h1 className="grow">Alunos</h1>
        <Link className="button small" href="/professor/alunos/novo">
          Novo aluno
        </Link>
      </div>
      <nav className="tabs">
        <Link href="/professor/alunos" aria-current={archived ? undefined : 'page'}>
          Ativos
        </Link>
        <Link href="/professor/alunos?aba=inativos" aria-current={archived ? 'page' : undefined}>
          Inativos
        </Link>
      </nav>
      <form className="field" role="search">
        {archived ? <input type="hidden" name="aba" value="inativos" /> : null}
        <label className="sr-only" htmlFor="student-search">
          Buscar por nome
        </label>
        <input id="student-search" type="search" name="q" defaultValue={q} placeholder="Buscar por nome" />
      </form>
      {students.length === 0 ? (
        <p className="muted">{q ? 'Nenhum aluno com esse nome.' : archived ? 'Nenhum aluno inativo.' : 'Cadastre o primeiro aluno.'}</p>
      ) : (
        <ul className="list">
          {students.map((student) => (
            <li key={student.id}>
              <Link className="row" href={`/professor/alunos/${student.id}`}>
                <span className="grow">
                  {student.name}
                  {student.nickname ? <span className="muted"> ({student.nickname})</span> : null}
                </span>
                <span className="muted">{describeRank(student.belt, student.degree)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
