import Link from 'next/link';
import { ExtraClassForm } from '@/components/extra-class-form';
import { TeacherDashboard } from '@/components/teacher-dashboard';
import { recordableDates } from '@/domain/attendance';
import { dateInTimeZone, formatShortDate } from '@/domain/dates';
import { getDb } from '@/db/client';
import { type ClassOnDate, describeClassPlace, listClassesOn, listLocations } from '@/server/schedule';
import { listStaff } from '@/server/staff';
import { listBirthdays, listMissingStudents } from '@/server/engagement';
import { listStudentProgress } from '@/server/progress';
import { listStudents } from '@/server/students';
import { requireStaff } from '@/server/session';
import { openClass } from './actions';

function ClassTitle({ item }: { item: ClassOnDate }) {
  const place = describeClassPlace(item);
  return (
    <span className="grow">
      {item.title}
      {place ? <span className="muted student-rank">{place}</span> : null}
    </span>
  );
}

export default async function ClassesPage({ searchParams }: { searchParams: Promise<{ data?: string }> }) {
  const member = await requireStaff();
  const today = dateInTimeZone(new Date());
  const dates = recordableDates(today);
  const requested = (await searchParams).data;
  const date = requested && dates.includes(requested) ? requested : today;
  const db = getDb();
  const { academyId } = member;
  const [classes, team, locations, pending, progress, missing, birthdays] = await Promise.all([
    listClassesOn(db, academyId, date),
    listStaff(db, academyId),
    listLocations(db, academyId),
    listStudents(db, { academyId, archived: false, pending: true }),
    listStudentProgress(db, { academyId, today }),
    listMissingStudents(db, { academyId, today }),
    listBirthdays(db, { academyId, today }),
  ]);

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
            Nenhuma aula na grade para esse dia. Monte a grade em <Link href="/professor/grade">Grade</Link>.
          </p>
        ) : (
          <ul className="list">
            {classes.map((item) => (
              <li key={item.sessionId ?? item.slotId}>
                {item.sessionId ? (
                  <Link className="row" href={`/professor/aula/${item.sessionId}`}>
                    <span className="time">{item.startTime}</span>
                    <ClassTitle item={item} />
                    <span className="muted">Ver presença</span>
                  </Link>
                ) : (
                  <form action={openClass} className="row">
                    <input type="hidden" name="slotId" value={item.slotId ?? ''} />
                    <input type="hidden" name="date" value={date} />
                    <span className="time">{item.startTime}</span>
                    <ClassTitle item={item} />
                    <button className="button small">Dar presença</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
        <ExtraClassForm date={date} team={team} locations={locations} />
      </section>

      <TeacherDashboard pendingCount={pending.length} progress={progress} missing={missing} birthdays={birthdays} />
    </>
  );
}
