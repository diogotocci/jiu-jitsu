import { notFound } from 'next/navigation';
import { AttendanceForm } from '@/components/attendance-form';
import { FeedbackForm } from '@/components/feedback-form';
import { FeedbackItem } from '@/components/feedback-item';
import { canRecordAttendance } from '@/domain/attendance';
import { describeRank } from '@/domain/belts';
import { dateInTimeZone, formatShortDate } from '@/domain/dates';
import { describeExpiry } from '@/domain/feedback';
import { getDb } from '@/db/client';
import { listPresentStudentIds } from '@/server/attendance';
import { listSessionFeedback, purgeExpiredFeedback } from '@/server/feedback';
import { describeClassPlace, getSession } from '@/server/schedule';
import { requireStaff } from '@/server/session';
import { isUuid } from '@/server/viewer';
import { listStudents } from '@/server/students';
import { giveFeedback, recordAttendance, removeFeedback } from '../../actions';

export default async function ClassSessionPage({ params }: { params: Promise<{ id: string }> }) {
  const member = await requireStaff();
  const db = getDb();
  const { id } = await params;
  const session = isUuid(id) ? await getSession(db, member.academyId, id) : null;
  if (!session) notFound();

  const now = new Date();
  await purgeExpiredFeedback(db, now);
  const [students, presentIds, feedback] = await Promise.all([
    listStudents(db, { academyId: member.academyId, archived: false }),
    listPresentStudentIds(db, session.id),
    listSessionFeedback(db, session.id, now),
  ]);
  const isOpen = canRecordAttendance(session.date, dateInTimeZone(now));
  const present = students.filter((student) => presentIds.includes(student.id));

  return (
    <>
      <header className="section">
        <h1>{session.title}</h1>
        <p className="muted">
          {[`${formatShortDate(session.date)}, ${session.startTime}`, describeClassPlace(session)].filter(Boolean).join('. ')}
        </p>
      </header>

      {!isOpen ? (
        <p className="notice">
          Essa aula tem mais de 7 dias. A presença e o feedback não podem mais ser alterados. Presentes: {present.length}.
        </p>
      ) : (
        <>
          <section className="section">
            <h2>Presença</h2>
            {students.length === 0 ? (
              <p className="muted">Nenhum aluno cadastrado ainda.</p>
            ) : (
              <AttendanceForm
                action={recordAttendance.bind(null, session.id)}
                presentIds={presentIds}
                students={students.map((student) => ({
                  id: student.id,
                  name: student.nickname ? `${student.name} (${student.nickname})` : student.name,
                  detail: describeRank(student.belt, student.degree),
                  photoUpdatedAt: student.photoUpdatedAt,
                }))}
              />
            )}
          </section>

          <section className="section">
            <h2>Feedback</h2>
            <FeedbackForm
              action={giveFeedback.bind(null, session.id)}
              students={(present.length ? present : students).map(({ id, name }) => ({ id, name }))}
            />
            {feedback.map((item) => (
              <FeedbackItem
                key={item.id}
                kind={item.kind}
                body={item.body}
                meta={`${item.studentName}. ${describeExpiry(item.createdAt, now)}`}
              >
                {item.reply ? (
                  <p className="feedback-reply">
                    <strong>Resposta do aluno:</strong> {item.reply}
                  </p>
                ) : null}
                <form action={removeFeedback.bind(null, session.id)}>
                  <input type="hidden" name="feedbackId" value={item.id} />
                  <button className="link-button">Apagar</button>
                </form>
              </FeedbackItem>
            ))}
          </section>
        </>
      )}
    </>
  );
}
