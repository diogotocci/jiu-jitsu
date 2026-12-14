import { FEEDBACK_KIND_LABELS, type FeedbackKind } from '@/domain/feedback';

/** One feedback, colored by kind: green for what went well, orange for what to improve. */
export function FeedbackItem({
  kind,
  body,
  meta,
  children,
}: {
  kind: FeedbackKind;
  body: string;
  meta: string;
  children?: React.ReactNode;
}) {
  return (
    <article className={`feedback feedback-${kind}`}>
      <p className="feedback-kind">{FEEDBACK_KIND_LABELS[kind]}</p>
      <p>{body}</p>
      <p className="muted">{meta}</p>
      {children}
    </article>
  );
}
