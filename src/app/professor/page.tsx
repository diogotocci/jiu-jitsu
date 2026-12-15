import { canManage } from '@/domain/roles';
import Link from 'next/link';
import { ExtraClassForm } from '@/components/extra-class-form';
import { recordableDates } from '@/domain/attendance';
import { dateInTimeZone, formatShortDate } from '@/domain/dates';
import { getDb } from '@/db/client';
import { listClassesOn } from '@/server/schedule';
import { requireStaff } from '@/server/session';
import { openClass } from './actions';

export default async function ClassesPage({ searchParams }: { searchParams: Promise<{ data?: string }> }) {
  const member = await requireStaff();
  const today = dateInTimeZone(new Date());
  const dates = recordableDates(today);
  const requested = (await searchParams).data;
  const date = requested && dates.includes(requested) ? requested : today;
  const classes = await listClassesOn(getDb(), member.academyId, date);

  return (
    <>
      <section className="section">
        <h1>{date === today ? 'Aulas de hoje' : `Aulas de ${formatShortDate(date)}`}</h1>
        <nav className="chips" aria-label="Dia">
          {dates.map((option) => (
            <Link
              key={option}
              href={option === today ? '/professor' : `/professor?data=${option}`}
              aria-current={option === date ? 'page' : undefined}
            >
              {option === today ? 'Hoje' : formatShortDate(option)}
            </Link>
          ))}
        </nav>
      </section>

      <section className="section" aria-label="Aulas">
        {classes.length === 0 ? (
          <p className="muted">
            Nenhuma aula na grade para esse dia.
            {canManage(member.role) ? (
              <>
                {' '}
                Monte a grade em <Link href="/professor/grade">Grade</Link>.
              </>
            ) : null}
          </p>
        ) : (
          <ul className="list">
            {classes.map((item) => (
              <li key={item.sessionId ?? item.slotId}>
                {item.sessionId ? (
                  <Link className="row" href={`/professor/aula/${item.sessionId}`}>
                    <span className="time">{item.startTime}</span>
                    <span className="grow">{item.title}</span>
                    <span className="muted">Ver presença</span>
                  </Link>
                ) : (
                  <form action={openClass} className="row">
                    <input type="hidden" name="slotId" value={item.slotId ?? ''} />
                    <input type="hidden" name="date" value={date} />
                    <span className="time">{item.startTime}</span>
                    <span className="grow">{item.title}</span>
                    <button className="button small">Dar presença</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
        <ExtraClassForm date={date} />
      </section>
    </>
  );
}
