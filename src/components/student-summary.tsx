import { Belt } from '@/components/belt';
import { FeedbackItem } from '@/components/feedback-item';
import { describeRank } from '@/domain/belts';
import { formatShortDate } from '@/domain/dates';
import { describeExpiry, type FeedbackKind } from '@/domain/feedback';

type Feedback = { id: string; kind: FeedbackKind; body: string; createdAt: Date; classDate: string; classTitle: string };

/** What a student sees about themselves; the teacher sees the same block on the student's page. */
export function StudentSummary({
  student,
  attendance,
  feedback,
  now,
}: {
  student: { belt: string; degree: number };
  attendance: { inDegree: number; total: number };
  feedback: Feedback[];
  now: Date;
}) {
  return (
    <>
      <section className="section rank">
        <Belt belt={student.belt} degree={student.degree} />
        <p className="rank-name">{describeRank(student.belt, student.degree)}</p>
        <div className="stats">
          <p>
            <span className="stat">{attendance.inDegree}</span>
            presenças no grau atual
          </p>
          <p>
            <span className="stat stat-small">{attendance.total}</span>
            no total
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Feedback da semana</h2>
        {feedback.length === 0 ? (
          <p className="muted">Nenhum feedback nos últimos 7 dias.</p>
        ) : (
          feedback.map((item) => (
            <FeedbackItem
              key={item.id}
              kind={item.kind}
              body={item.body}
              meta={`${describeExpiry(item.createdAt, now)} Aula: ${item.classTitle}, ${formatShortDate(item.classDate)}`}
            />
          ))
        )}
      </section>
    </>
  );
}
