import Link from 'next/link';
import { describeRank } from '@/domain/belts';
import { dateInTimeZone } from '@/domain/dates';
import { getDb } from '@/db/client';
import { listStudentProgress } from '@/server/progress';
import { requireTeacher } from '@/server/session';
import { listStudents } from '@/server/students';

type Row = { id: string; name: string; nickname: string | null; rank: string; percent: number | null };

async function loadRows(academyId: string, options: { archived: boolean; search: string; byProgress: boolean }): Promise<Row[]> {
  const db = getDb();
  if (options.archived) {
    const students = await listStudents(db, { academyId, archived: true, search: options.search });
    return students.map((student) => ({ ...student, rank: describeRank(student.belt, student.degree), percent: null }));
  }
  const needle = options.search.trim().toLowerCase();
  const rows = (await listStudentProgress(db, { academyId, today: dateInTimeZone(new Date()) }))
    .filter(({ student }) => !needle || `${student.name} ${student.nickname ?? ''}`.toLowerCase().includes(needle))
    .map(({ student, progress }) => ({
      ...student,
      rank: describeRank(student.belt, student.degree),
      percent: progress?.percent ?? null,
    }));
  return options.byProgress ? rows.sort((a, b) => (b.percent ?? -1) - (a.percent ?? -1)) : rows;
}

export default async function StudentsPage({ searchParams }: { searchParams: Promise<{ q?: string; aba?: string; ordem?: string }> }) {
  const member = await requireTeacher();
  const { q = '', aba, ordem } = await searchParams;
  const archived = aba === 'inativos';
  const byProgress = !archived && ordem === 'progresso';
  const rows = await loadRows(member.academyId, { archived, search: q, byProgress });

  return (
    <section className="section">
      <div className="row">
        <h1 className="grow">Alunos</h1>
        <Link className="button small" href="/professor/alunos/novo">
          Novo aluno
        </Link>
      </div>
      <nav className="tabs">
        <Link href="/professor/alunos" aria-current={archived || byProgress ? undefined : 'page'}>
          Ativos
        </Link>
        <Link href="/professor/alunos?ordem=progresso" aria-current={byProgress ? 'page' : undefined}>
          Perto de graduar
        </Link>
        <Link href="/professor/alunos?aba=inativos" aria-current={archived ? 'page' : undefined}>
          Inativos
        </Link>
      </nav>
      <form className="field" role="search">
        {archived ? <input type="hidden" name="aba" value="inativos" /> : null}
        {byProgress ? <input type="hidden" name="ordem" value="progresso" /> : null}
        <label className="sr-only" htmlFor="student-search">
          Buscar por nome
        </label>
        <input id="student-search" type="search" name="q" defaultValue={q} placeholder="Buscar por nome" />
      </form>
      {rows.length === 0 ? (
        <p className="muted">{q ? 'Nenhum aluno com esse nome.' : archived ? 'Nenhum aluno inativo.' : 'Cadastre o primeiro aluno.'}</p>
      ) : (
        <ul className="list">
          {rows.map((student) => (
            <li key={student.id}>
              <Link className="row" href={`/professor/alunos/${student.id}`}>
                <span className="grow">
                  {student.name}
                  {student.nickname ? <span className="muted"> ({student.nickname})</span> : null}
                  <span className="muted student-rank">{student.rank}</span>
                </span>
                {student.percent !== null ? (
                  <span className={`percent${student.percent >= 100 ? ' is-ready' : ''}`}>{student.percent}%</span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
