import { ActionForm } from '@/components/action-form';
import { getDb } from '@/db/client';
import { MIN_PASSWORD_LENGTH } from '@/domain/password';
import { requireTeacher } from '@/server/session';
import { listStaff } from '@/server/staff';
import { addMember, removeMember, resetPassword } from './actions';

const ROLE_LABELS = { teacher: 'Professor', instructor: 'Monitor' } as const;

function PasswordField({ label }: { label: string }) {
  return (
    <label className="field">
      {label}
      <input type="text" name="password" minLength={MIN_PASSWORD_LENGTH} required autoComplete="off" />
    </label>
  );
}

export default async function TeamPage() {
  const member = await requireTeacher();
  const team = await listStaff(getDb(), member.academyId);

  return (
    <>
      <section className="section">
        <h1>Equipe</h1>
        <p className="muted">
          Monitores dão presença e escrevem feedback. Professores também cadastram alunos, graduam e mudam a grade e as regras.
        </p>
        <ul className="list">
          {team.map((person) => (
            <li key={person.id} className="team-member">
              <div className="row">
                <span className="grow">
                  {person.name}
                  <span className="muted student-rank">{person.email}</span>
                </span>
                <span className="muted">{ROLE_LABELS[person.role]}</span>
              </div>
              {person.id === member.id ? (
                <p className="muted">Você. Troque sua senha em Minha conta.</p>
              ) : (
                <details>
                  <summary>Trocar senha ou remover</summary>
                  <ActionForm
                    action={resetPassword.bind(null, person.id)}
                    submitLabel="Definir nova senha"
                    savedMessage="Senha trocada."
                    resetOnSuccess
                  >
                    <PasswordField label="Nova senha" />
                    <span className="muted">Passe a senha para a pessoa. Ela sai de todos os aparelhos.</span>
                  </ActionForm>
                  <form action={removeMember.bind(null, person.id)} className="remove-member">
                    <button className="button ghost small">Remover da equipe</button>
                  </form>
                </details>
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
          savedMessage="Adicionado. Passe o e-mail e a senha para a pessoa."
          resetOnSuccess
        >
          <label className="field">
            Nome
            <input name="name" required autoComplete="off" />
          </label>
          <label className="field">
            E-mail
            <input type="email" name="email" required autoComplete="off" />
          </label>
          <label className="field">
            Função
            <select name="role" defaultValue="instructor">
              <option value="instructor">Monitor</option>
              <option value="teacher">Professor</option>
            </select>
          </label>
          <PasswordField label="Senha inicial" />
        </ActionForm>
      </section>
    </>
  );
}
