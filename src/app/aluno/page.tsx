import Link from 'next/link';
import { redirect } from 'next/navigation';
import { SignOut } from '@/components/sign-out';
import { Topbar } from '@/components/topbar';
import { replyFeedback } from './actions';
import { PhotoPicker } from '@/components/photo-picker';
import { RankSummary, WeekFeedback } from '@/components/student-summary';
import { dateInTimeZone } from '@/domain/dates';
import { getDb } from '@/db/client';
import { countAttendance } from '@/server/attendance';
import { listStudentFeedback, purgeExpiredFeedback } from '@/server/feedback';
import { listStudentProgress } from '@/server/progress';
import { getViewer } from '@/server/session';

/** Read-only home of a student (or of a guardian, who can switch between their kids). Never shows internal notes. */
export default async function StudentHomePage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const viewer = await getViewer();
  // Students, guardians, and team members who also train (they get a way back to the panel).
  if (viewer?.kind === 'pending') {
    return (
      <main className="shell signin">
        <h1>Cadastro enviado</h1>
        <p className="notice">O professor vai conferir os seus dados e confirmar o cadastro. Depois disso, é só abrir o app de novo.</p>
        <SignOut className="button ghost" />
      </main>
    );
  }
  if (!viewer || viewer.kind === 'unknown' || viewer.students.length === 0) redirect('/');

  // Only students linked to the signed-in e-mail can be selected.
  const requested = (await searchParams).id;
  const selected = viewer.students.find((candidate) => candidate.id === requested) ?? viewer.students[0];
  const db = getDb();
  const now = new Date();
  await purgeExpiredFeedback(db, now);
  const [[row], attendance, feedback] = await Promise.all([
    listStudentProgress(db, { academyId: selected.academyId, today: dateInTimeZone(now), studentId: selected.id }),
    countAttendance(db, selected),
    listStudentFeedback(db, selected.id, now),
  ]);
  const { student, progress } = row;
  const fixedComments = [
    ['Pontos a melhorar', student.improvementNotes],
    ['Pontos positivos', student.strengthNotes],
    ['Sugestões de estudo', student.studySuggestions],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <div className="shell">
      <Topbar
        title={student.nickname ?? student.name}
        switchTo={viewer.kind === 'staff' ? { href: '/professor', label: 'Voltar ao painel' } : undefined}
      />
      <main className="main">
        {viewer.students.length > 1 ? (
          <nav className="chips" aria-label="Aluno">
            {viewer.students.map((option) => (
              <Link key={option.id} href={`/aluno?id=${option.id}`} aria-current={option.id === student.id ? 'page' : undefined}>
                {option.nickname ?? option.name}
              </Link>
            ))}
          </nav>
        ) : null}
        <PhotoPicker student={student} />
        <RankSummary student={student} progress={progress} attendance={attendance} />
        {progress?.isReady ? <p className="notice">Você está apto para a avaliação. O professor vai marcar a avaliação com você.</p> : null}
        <WeekFeedback feedback={feedback} now={now} replyAction={replyFeedback} />
        {fixedComments.map(([title, text]) => (
          <section key={title} className="section">
            <h2>{title}</h2>
            <p className="fixed-comment">{text}</p>
          </section>
        ))}
      </main>
    </div>
  );
}
