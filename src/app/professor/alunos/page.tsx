import Link from 'next/link';
import { describeRank } from '@/domain/belts';
import { dateInTimeZone } from '@/domain/dates';
import { getDb } from '@/db/client';
import { listStudentProgress } from '@/server/progress';
import { requireStaff } from '@/server/session';
import { InviteLink } from '@/components/invite-link';
import { PullToRefresh, RefreshButton } from '@/components/pull-to-refresh';
import { getInviteCode } from '@/server/invites';
import { listStudents } from '@/server/students';
import { Avatar } from '@/components/avatar';
import { newInviteLink } from './actions';

type Row = { id: string; name: string; nickname: string | null; photoUpdatedAt: Date | null; rank: string; percent: number | null };

async function loadRows(
  academyId: string,
  options: { archived: boolean; pending: boolean; search: string; byProgress: boolean },
): Promise<Row[]> {
  const db = getDb();
  if (options.archived || options.pending) {
    const students = await listStudents(db, { academyId, archived: options.archived, pending: options.pending, search: options.search });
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
  const member = await requireStaff();
  const { q = '', aba, ordem } = await searchParams;
  const archived = aba === 'inativos';
  const pending = aba === 'pedidos';
  const byProgress = !archived && !pending && ordem === 'progresso';
  const db = getDb();
  const [rows, requests, inviteCode] = await Promise.all([
    loadRows(member.academyId, { archived, pending, search: q, byProgress }),
    listStudents(db, { academyId: member.academyId, archived: false, pending: true }),
    pending ? getInviteCode(db, member.academyId) : null,
  ]);

  const content = (
    <section className="section">
      <div className="row">
        <h1 className="grow">Alunos</h1>
        {pending ? <RefreshButton /> : null}
        <Link className="button small" href="/professor/alunos/novo">
          Novo aluno
        </Link>
      </div>
      <nav className="tabs">
        <Link href="/professor/alunos" aria-current={archived || pending || byProgress ? undefined : 'page'}>
          Ativos
        </Link>
        <Link href="/professor/alunos?ordem=progresso" aria-current={byProgress ? 'page' : undefined}>
          Perto de graduar
        </Link>
        <Link href="/professor/alunos?aba=inativos" aria-current={archived ? 'page' : undefined}>
          Inativos
        </Link>
        <Link href="/professor/alunos?aba=pedidos" aria-current={pending ? 'page' : undefined}>
          Pedidos{requests.length > 0 ? ` (${requests.length})` : ''}
        </Link>
      </nav>
      {inviteCode ? (
        <div className="card">
          <p>Mande este link para o aluno se cadastrar. O cadastro chega aqui para você confirmar.</p>
          <InviteLink code={inviteCode} />
          <form action={newInviteLink}>
            <button className="link-button">Gerar novo link (o antigo para de funcionar)</button>
          </form>
        </div>
      ) : null}
      <form className="field" role="search">
        {archived || pending ? <input type="hidden" name="aba" value={aba} /> : null}
        {byProgress ? <input type="hidden" name="ordem" value="progresso" /> : null}
        <label className="sr-only" htmlFor="student-search">
          Buscar por nome
        </label>
        <input id="student-search" type="search" name="q" defaultValue={q} placeholder="Buscar por nome" />
      </form>
      {rows.length === 0 ? (
        <p className="muted">
          {q
            ? 'Nenhum aluno com esse nome.'
            : archived
              ? 'Nenhum aluno inativo.'
              : pending
                ? 'Nenhum pedido de cadastro.'
                : 'Cadastre o primeiro aluno.'}
        </p>
      ) : (
        <ul className="list">
          {rows.map((student) => (
            <li key={student.id}>
              <Link className="row" href={`/professor/alunos/${student.id}`}>
                <Avatar student={student} />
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
  return pending ? <PullToRefresh>{content}</PullToRefresh> : content;
}
