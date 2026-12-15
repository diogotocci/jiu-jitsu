import { ActionForm } from '@/components/action-form';
import { getDb } from '@/db/client';
import { ROLE_LABELS } from '@/domain/roles';
import { requireTeacher } from '@/server/session';
import { listStaff } from '@/server/staff';
import { addMember, removeMember } from './actions';

export default async function TeamPage() {
  const member = await requireTeacher();
  const team = await listStaff(getDb(), member.academyId);

  return (
    <>
      <section className="section">
        <h1>Equipe</h1>
        <p className="muted">
          Monitores dão presença e escrevem feedback. Professores e admins também cadastram alunos, graduam e mudam a grade e as regras.
          Cada um entra com o Google do e-mail cadastrado.
        </p>
        <ul className="list">
          {team.map((person) => (
            <li key={person.id} className="row">
              <span className="grow">
                {person.name}
                <span className="muted student-rank">
                  {person.email}, {ROLE_LABELS[person.role].toLowerCase()}
                </span>
              </span>
              {person.id === member.id ? (
                <span className="muted">Você</span>
              ) : (
                <form action={removeMember.bind(null, person.id)}>
                  <button className="link-button">Remover</button>
                </form>
              )}
            </li>
          ))}
        </ul>
      </section>
      <section className="section">
        <h2>Adicionar à equipe</h2>
        <ActionForm
          action={addMember}
          submitLabel="Adicionar"
          savedMessage="Adicionado. A pessoa já pode entrar com o Google."
          resetOnSuccess
        >
          <label className="field">
            Nome
            <input name="name" required autoComplete="off" />
          </label>
          <label className="field">
            E-mail do Google
            <input type="email" name="email" required autoComplete="off" />
          </label>
          <label className="field">
            Função
            <select name="role" defaultValue="instructor">
              <option value="instructor">Monitor</option>
              <option value="teacher">Professor</option>
              <option value="admin">Admin</option>
            </select>
          </label>
        </ActionForm>
      </section>
    </>
  );
}
