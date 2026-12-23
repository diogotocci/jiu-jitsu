import { notFound } from 'next/navigation';
import { PhotoPicker } from '@/components/photo-picker';
import { StudentForm } from '@/components/student-form';
import { canEditHealth } from '@/domain/roles';
import { FixedCommentsForm, PromotionForm, ProgressAdjustmentForm } from '@/components/student-progress-forms';
import { RankSummary, WeekFeedback } from '@/components/student-summary';
import { dateInTimeZone } from '@/domain/dates';
import { getDb } from '@/db/client';
import { countAttendance } from '@/server/attendance';
import { listStudentFeedback, purgeExpiredFeedback } from '@/server/feedback';
import { listPromotions, listStudentProgress } from '@/server/progress';
import { requireStaff } from '@/server/session';
import { isUuid } from '@/server/viewer';
import { approveRequest, rejectRequest, saveStudent, toggleArchived } from '../actions';

export default async function StudentPage({ params }: { params: Promise<{ id: string }> }) {
  const member = await requireStaff();
  const db = getDb();
  const { id } = await params;
  const now = new Date();
  const [row] = isUuid(id) ? await listStudentProgress(db, { academyId: member.academyId, today: dateInTimeZone(now), studentId: id }) : [];
  if (!row) notFound();
  const { student, progress } = row;

  await purgeExpiredFeedback(db, now);
  const [attendance, feedback, history] = await Promise.all([
    countAttendance(db, student),
    listStudentFeedback(db, student.id, now),
    listPromotions(db, student.id),
  ]);
  const isArchived = student.archivedAt !== null;

  return (
    <>
      <header className="section">
        <PhotoPicker student={student} />
        <h1>{student.name}</h1>
        {isArchived ? <p className="notice">Aluno inativo. Não aparece na lista de presença.</p> : null}
      </header>
      {student.pendingSince ? (
        <section className="section card">
          <p>
            <strong>Pedido de cadastro pelo link.</strong> Confira os dados e a faixa abaixo, corrija o que precisar e confirme.
          </p>
          <div className="row-actions">
            <form action={approveRequest.bind(null, student.id)}>
              <button className="button">Aprovar</button>
            </form>
            <form action={rejectRequest.bind(null, student.id)}>
              <button className="button ghost">Recusar</button>
            </form>
          </div>
        </section>
      ) : null}
      <RankSummary student={student} progress={progress} attendance={attendance} isAdjustable />
      <WeekFeedback feedback={feedback} now={now} />
      <FixedCommentsForm student={student} />
      <ProgressAdjustmentForm
        key={`${student.progressAdjustment}-${student.progressLockedPercent}`}
        student={student}
        goal={progress?.goal ?? null}
      />
      <PromotionForm student={student} history={history} />
      <section className="section">
        <h2>Dados</h2>
        <StudentForm
          action={saveStudent.bind(null, student.id)}
          values={student}
          submitLabel="Salvar alterações"
          canEditHealth={canEditHealth(member.role)}
        />
      </section>
      <form action={toggleArchived.bind(null, student.id, !isArchived)}>
        <button className="button ghost">{isArchived ? 'Reativar aluno' : 'Arquivar aluno'}</button>
      </form>
    </>
  );
}
