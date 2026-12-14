import { SlotForm } from '@/components/slot-form';
import { WEEKDAY_NAMES } from '@/domain/dates';
import { getDb } from '@/db/client';
import { listSlots } from '@/server/schedule';
import { requireTeacher } from '@/server/session';
import { removeSlot } from './actions';

export default async function SchedulePage() {
  const member = await requireTeacher();
  const slots = await listSlots(getDb(), member.academyId);

  return (
    <>
      <section className="section">
        <h1>Grade semanal</h1>
        <p className="muted">As aulas da grade aparecem todo dia na tela de presença.</p>
        {slots.length === 0 ? (
          <p className="muted">A grade está vazia. Adicione a primeira aula abaixo.</p>
        ) : (
          <ul className="list">
            {slots.map((slot) => (
              <li key={slot.id} className="row">
                <span className="time">{slot.startTime}</span>
                <span className="grow">
                  {slot.title}
                  <span className="muted"> {WEEKDAY_NAMES[slot.weekday]}</span>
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
        <SlotForm />
      </section>
    </>
  );
}
