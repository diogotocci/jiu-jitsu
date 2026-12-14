/** Progress toward the next degree, as a percentage only: the student never sees "12 classes left" (10.8). */
export function ProgressBar({ percent, isLocked }: { percent: number; isLocked: boolean }) {
  return (
    <div className="progress">
      <div className="progress-head">
        <span className="stat">{percent}%</span>
        <span className="muted">
          {percent >= 100 ? 'Apto para avaliação' : 'até o próximo grau'}
          {isLocked ? '. Barra travada.' : ''}
        </span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progresso até o próximo grau"
      >
        <div className={`progress-fill${percent >= 100 ? ' is-ready' : ''}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
