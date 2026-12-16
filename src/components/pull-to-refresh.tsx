'use client';

import { RefreshCw } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';

const TRIGGER_PX = 70;

/**
 * Reloads the server data of the page when the user pulls down from the top of the screen.
 * The browser's own pull-to-refresh is off (overscroll-behavior: none) and does not exist in the installed app.
 */
export function PullToRefresh({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isRefreshing, startRefresh] = useTransition();
  const [pull, setPull] = useState(0);
  const startY = useRef<number | null>(null);

  useEffect(() => {
    let distance = 0;
    const onStart = (event: TouchEvent) => {
      // .main is the scrolling area of the app shell; only a pull from its very top refreshes.
      const scrolled = document.querySelector('.main')?.scrollTop ?? window.scrollY;
      startY.current = scrolled === 0 ? event.touches[0].clientY : null;
    };
    const onMove = (event: TouchEvent) => {
      if (startY.current === null) return;
      distance = Math.max(0, event.touches[0].clientY - startY.current);
      setPull(Math.min(distance, TRIGGER_PX * 1.5));
    };
    const onEnd = () => {
      if (startY.current !== null && distance >= TRIGGER_PX) startRefresh(() => router.refresh());
      startY.current = null;
      distance = 0;
      setPull(0);
    };
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onEnd);
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [router]);

  const isActive = isRefreshing || pull > 0;
  return (
    <>
      <div className="pull-indicator" style={{ height: isRefreshing ? 40 : pull / 2 }} aria-hidden={!isActive}>
        {isActive ? (
          <RefreshCw
            size={20}
            className={isRefreshing ? 'spin' : undefined}
            style={isRefreshing ? undefined : { transform: `rotate(${(pull / TRIGGER_PX) * 270}deg)` }}
          />
        ) : null}
      </div>
      {children}
    </>
  );
}

/** Round button that reloads the server data of the page. */
export function RefreshButton() {
  const router = useRouter();
  const [isRefreshing, startRefresh] = useTransition();
  return (
    <button
      type="button"
      className="icon-button refresh-button"
      onClick={() => startRefresh(() => router.refresh())}
      disabled={isRefreshing}
      aria-label="Atualizar"
      title="Atualizar"
    >
      <RefreshCw size={18} aria-hidden className={isRefreshing ? 'spin' : undefined} />
    </button>
  );
}
