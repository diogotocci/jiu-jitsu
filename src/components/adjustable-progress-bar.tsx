'use client';

import { useRef, useState, useTransition } from 'react';
import { dragProgress } from '@/app/professor/alunos/[id]/actions';
import { ProgressBar, ProgressFill } from '@/components/progress-bar';

type Props = { studentId: string; percent: number; goal: number; isLocked: boolean };

/**
 * Teacher-only bar that follows the finger. It snaps to whole classes (one class is 100 / goal percent) and saves
 * when the finger lifts; the server turns the percentage into bonus classes.
 */
export function AdjustableProgressBar({ studentId, percent, goal, isLocked }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragged, setDragged] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [isPending, startTransition] = useTransition();
  const shown = dragged ?? percent;

  const snap = (value: number) => Math.min(100, Math.max(0, Math.round((Math.round((value / 100) * goal) / goal) * 100)));

  function percentAt(clientX: number) {
    const rect = trackRef.current!.getBoundingClientRect();
    return snap(((clientX - rect.left) / rect.width) * 100);
  }

  function save(value: number) {
    if (value === percent) {
      setDragged(null);
      return;
    }
    setDragged(value);
    startTransition(async () => {
      const result = await dragProgress(studentId, value);
      setMessage(result.error ?? '');
      setDragged(null);
    });
  }

  return (
    <ProgressBar percent={shown} isLocked={isLocked}>
      <div
        ref={trackRef}
        className={`progress-track adjustable${isPending ? ' is-saving' : ''}`}
        role="slider"
        tabIndex={0}
        aria-valuenow={shown}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${shown}%`}
        aria-label="Arraste para ajustar o progresso"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          setMessage('');
          setDragged(percentAt(event.clientX));
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) setDragged(percentAt(event.clientX));
        }}
        onPointerUp={(event) => save(percentAt(event.clientX))}
        onPointerCancel={() => setDragged(null)}
        onKeyDown={(event) => {
          const step =
            event.key === 'ArrowRight' || event.key === 'ArrowUp' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowDown' ? -1 : 0;
          if (!step) return;
          event.preventDefault();
          save(snap(shown + (step * 100) / goal));
        }}
      >
        <ProgressFill percent={shown} />
        <span className="progress-knob" style={{ left: `${shown}%` }} aria-hidden />
      </div>
      <span role="status" className="muted progress-hint">
        {isPending ? 'Salvando...' : message || 'Arraste a barra para ajustar. O aluno só vê.'}
      </span>
    </ProgressBar>
  );
}
