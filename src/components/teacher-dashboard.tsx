import Link from 'next/link';
import { whatsappLink } from '@/domain/engagement';
import { formatShortDate } from '@/domain/dates';
import type { listBirthdays, listMissingStudents } from '@/server/engagement';
import type { listStudentProgress } from '@/server/progress';

const NEAR_GRADUATION_PERCENT = 80;

const callName = (student: { name: string; nickname: string | null }) => student.nickname || student.name.split(' ')[0];

type Props = {
  pendingCount: number;
  progress: Awaited<ReturnType<typeof listStudentProgress>>;
  missing: Awaited<ReturnType<typeof listMissingStudents>>;
  birthdays: Awaited<ReturnType<typeof listBirthdays>>;
};

/** What needs the teacher's attention today: sign-up requests, students near graduation, missing students and birthdays. */
export function TeacherDashboard({ pendingCount, progress, missing, birthdays }: Props) {
  const near = progress
    .filter((row) => row.progress && row.progress.percent >= NEAR_GRADUATION_PERCENT)
    .sort((a, b) => (b.progress?.percent ?? 0) - (a.progress?.percent ?? 0));

  return (
    <>
      {pendingCount > 0 ? (
        <Link className="notice dashboard-link" href="/professor/alunos?aba=pedidos">
          {pendingCount === 1 ? '1 pedido de cadastro' : `${pendingCount} pedidos de cadastro`} esperando aprovação
        </Link>
      ) : null}

      {near.length > 0 ? (
        <section className="section">
          <h2>Perto de graduar</h2>
          <ul className="list">
            {near.map(({ student, progress: bar }) => (
              <li key={student.id}>
                <Link className="row" href={`/professor/alunos/${student.id}`}>
                  <span className="grow">{student.name}</span>
                  <span className="muted">{bar?.isReady ? 'Apto' : `${bar?.percent}%`}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {missing.length > 0 ? (
        <section className="section">
          <h2>Sumidos</h2>
          <p className="muted">Uma semana ou mais sem treinar.</p>
          <ul className="list">
            {missing.map(({ student, days, lastClass }) => {
              const link = whatsappLink(
                student.phone,
                `Oi, ${callName(student)}! Sentimos sua falta no treino. Está tudo bem? Te esperamos no tatame.`,
              );
              return (
                <li key={student.id} className="row">
                  <Link className="grow" href={`/professor/alunos/${student.id}`}>
                    {student.name}
                    <span className="muted student-rank">
                      {lastClass ? `${days} dias sem treinar, último treino em ${formatShortDate(lastClass)}` : 'Ainda não treinou'}
                    </span>
                  </Link>
                  {link ? (
                    <a className="button small" href={link} target="_blank" rel="noreferrer">
                      WhatsApp
                    </a>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {birthdays.length > 0 ? (
        <section className="section">
          <h2>Aniversários da semana</h2>
          <ul className="list">
            {birthdays.map((student) => {
              const link = whatsappLink(student.phone, `Parabéns, ${callName(student)}! Feliz aniversário, bom treino e muita saúde.`);
              return (
                <li key={student.id} className="row">
                  <Link className="grow" href={`/professor/alunos/${student.id}`}>
                    {student.name}
                    <span className="muted student-rank">
                      {student.inDays === 0 ? 'Hoje' : student.inDays === 1 ? 'Amanhã' : `Em ${student.inDays} dias`}
                    </span>
                  </Link>
                  {link ? (
                    <a className="button small ghost" href={link} target="_blank" rel="noreferrer">
                      Parabéns
                    </a>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </>
  );
}
