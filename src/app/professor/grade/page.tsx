import { SlotForm } from '@/components/slot-form';
import { WEEKDAY_NAMES } from '@/domain/dates';
import { getDb } from '@/db/client';
import { describeClassPlace, listLocations, listSlots } from '@/server/schedule';
import { listStaff } from '@/server/staff';
import { requireStaff } from '@/server/session';
import { removeSlot } from './actions';

export default async function SchedulePage() {
  const member = await requireStaff();
  const db = getDb();
  const [slots, team, locations] = await Promise.all([
    listSlots(db, member.academyId),
    listStaff(db, member.academyId),
    listLocations(db, member.academyId),
  ]);

  return (
    <>
      <section className="section">
        <h1>Grade semanal</h1>
        <p className="muted">As aulas da grade aparecem todo dia na tela de presença.</p>
        {slots.length === 0 ? (
          <p className="muted">A grade está vazia. Adicione a primeira aula abaixo.</p>
        ) : (
          <ul className="list">
            {slots.map(({ slot, instructorName }) => (
              <li key={slot.id} className="row">
                <span className="time">{slot.startTime}</span>
                <span className="grow">
                  {slot.title}
                  <span className="muted"> {WEEKDAY_NAMES[slot.weekday]}</span>
                  <span className="muted student-rank">{describeClassPlace({ location: slot.location, instructorName })}</span>
                </span>
                <form action={removeSlot.bind(null, slot.id)}>
                  <button className="link-button">Remover</button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="section">
        <h2>Nova aula</h2>
        <SlotForm team={team} locations={locations} />
      </section>
    </>
  );
}
