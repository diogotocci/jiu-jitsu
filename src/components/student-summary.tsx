import type { FormState } from '@/app/professor/actions';
import { ActionForm } from '@/components/action-form';
import { Belt } from '@/components/belt';
import { FeedbackItem } from '@/components/feedback-item';
import { AdjustableProgressBar } from '@/components/adjustable-progress-bar';
import { ProgressBar } from '@/components/progress-bar';
import { describeRank } from '@/domain/belts';
import { formatShortDate } from '@/domain/dates';
import { describeExpiry, type FeedbackKind } from '@/domain/feedback';

type Feedback = {
  id: string;
  kind: FeedbackKind;
  body: string;
  reply: string | null;
  createdAt: Date;
  classDate: string;
  classTitle: string;
};
type ReplyAction = (feedbackId: string, state: FormState, formData: FormData) => Promise<FormState>;

/** Rank, progress toward the next degree and attendance of a student. */
export function RankSummary({
  student,
  progress,
  attendance,
  isAdjustable = false,
}: {
  student: { id: string; belt: string; degree: number; progressLockedPercent: number | null; injuryPausedSince: string | null };
  progress: { percent: number; goal: number } | null;
  attendance: { inDegree: number; total: number };
  /** Teacher view: the bar can be dragged. The student view leaves this off. */
  isAdjustable?: boolean;
}) {
  const isLocked = student.progressLockedPercent !== null;
  return (
    <section className="section rank">
      <Belt belt={student.belt} degree={student.degree} />
      <p className="rank-name">{describeRank(student.belt, student.degree)}</p>
      {progress && isAdjustable ? (
        <AdjustableProgressBar
          key={progress.percent}
          studentId={student.id}
          percent={progress.percent}
          goal={progress.goal}
          isLocked={isLocked}
        />
      ) : progress ? (
        <ProgressBar percent={progress.percent} isLocked={isLocked} />
      ) : null}
      {student.injuryPausedSince ? (
        <p className="notice">
          Barra pausada por lesão desde {formatShortDate(student.injuryPausedSince)}. Ela não cai enquanto durar a pausa.
        </p>
      ) : null}
      <div className="stats">
        <p>
          <span className="stat stat-small">{attendance.inDegree}</span>
          presenças no grau atual
        </p>
        <p>
          <span className="stat stat-small">{attendance.total}</span>
          no total
        </p>
      </div>
    </section>
  );
}

/** With `replyAction` (student view) each feedback gets a reply box; otherwise the student's reply is shown. */
export function WeekFeedback({ feedback, now, replyAction }: { feedback: Feedback[]; now: Date; replyAction?: ReplyAction }) {
  return (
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
          >
            {replyAction ? (
              <ActionForm action={replyAction.bind(null, item.id)} submitLabel="Responder" savedMessage="Resposta enviada.">
                <label className="field">
                  Sua resposta
                  <textarea name="reply" rows={2} maxLength={500} defaultValue={item.reply ?? ''} />
                </label>
              </ActionForm>
            ) : item.reply ? (
              <p className="feedback-reply">
                <strong>Resposta do aluno:</strong> {item.reply}
              </p>
            ) : null}
          </FeedbackItem>
        ))
      )}
    </section>
  );
}
