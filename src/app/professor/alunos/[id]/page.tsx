import { notFound } from 'next/navigation';
import { StudentForm } from '@/components/student-form';
import { StudentSummary } from '@/components/student-summary';
import { getDb } from '@/db/client';
import { countAttendance } from '@/server/attendance';
import { listStudentFeedback, purgeExpiredFeedback } from '@/server/feedback';
import { requireTeacher } from '@/server/session';
import { getStudent } from '@/server/students';
import { isUuid } from '@/server/viewer';
import { saveStudent, toggleArchived } from '../actions';

export default async function StudentPage({ params }: { params: Promise<{ id: string }> }) {
  const member = await requireTeacher();
  const db = getDb();
  const { id } = await params;
  const student = isUuid(id) ? await getStudent(db, member.academyId, id) : null;
  if (!student) notFound();

  const now = new Date();
  await purgeExpiredFeedback(db, now);
  const [attendance, feedback] = await Promise.all([countAttendance(db, student), listStudentFeedback(db, student.id, now)]);
  const isArchived = student.archivedAt !== null;

  return (
    <>
      <header className="section">
        <h1>{student.name}</h1>
        {isArchived ? <p className="notice">Aluno inativo. Não aparece na lista de presença.</p> : null}
      </header>
      <StudentSummary student={student} attendance={attendance} feedback={feedback} now={now} />
      <section className="section">
        <h2>Dados</h2>
        <StudentForm action={saveStudent.bind(null, student.id)} values={student} submitLabel="Salvar alterações" />
      </section>
      <form action={toggleArchived.bind(null, student.id, !isArchived)}>
        <button className="button ghost">{isArchived ? 'Reativar aluno' : 'Arquivar aluno'}</button>
      </form>
    </>
  );
}
