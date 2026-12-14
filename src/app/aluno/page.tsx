import Link from 'next/link';
import { redirect } from 'next/navigation';
import { SignOut } from '@/components/sign-out';
import { StudentSummary } from '@/components/student-summary';
import { getDb } from '@/db/client';
import { countAttendance } from '@/server/attendance';
import { listStudentFeedback, purgeExpiredFeedback } from '@/server/feedback';
import { getViewer } from '@/server/session';

export default async function StudentHomePage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const viewer = await getViewer();
  if (viewer?.kind !== 'student') redirect('/');

  // A guardian e-mail can be linked to several kids; only students linked to this e-mail are selectable.
  const requested = (await searchParams).id;
  const student = viewer.students.find((candidate) => candidate.id === requested) ?? viewer.students[0];
  const db = getDb();
  const now = new Date();
  await purgeExpiredFeedback(db, now);
  const [attendance, feedback] = await Promise.all([countAttendance(db, student), listStudentFeedback(db, student.id, now)]);

  return (
    <div className="shell">
      <header className="topbar">
        <strong>{student.nickname ?? student.name}</strong>
        <SignOut className="button small ghost" />
      </header>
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
        <StudentSummary student={student} attendance={attendance} feedback={feedback} now={now} />
      </main>
    </div>
  );
}
