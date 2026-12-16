import { headers } from 'next/headers';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { GoogleSignIn } from '@/components/google-sign-in';
import { SignOut } from '@/components/sign-out';
import { StudentForm } from '@/components/student-form';
import { dateInTimeZone } from '@/domain/dates';
import { getDb } from '@/db/client';
import { auth } from '@/lib/auth';
import { findAcademyByInvite } from '@/server/invites';
import { getViewer } from '@/server/session';
import { signUp } from './actions';

/** Sign-up through the link the teacher shares: Google first, then the student fills in their data and waits. */
export default async function InvitePage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ erro?: string }>;
}) {
  const { code } = await params;
  const { erro } = await searchParams;
  const academy = await findAcademyByInvite(getDb(), code);
  const viewer = await getViewer();
  if (viewer && viewer.kind !== 'unknown') redirect('/');

  const header = (
    <>
      <Image className="signin-logo" src="/logo.png" width={128} height={128} alt="Davi Caramalho Jiu-Jitsu Brasileiro" priority />
      <h1>Cadastro de aluno</h1>
    </>
  );

  if (!academy) {
    return (
      <main className="shell signin">
        {header}
        <p className="notice" role="alert">
          <strong>Link inválido ou antigo.</strong> Peça um novo link ao professor.
        </p>
      </main>
    );
  }

  if (!viewer) {
    return (
      <main className="shell signin">
        {header}
        <p className="muted">
          Entre com a sua conta Google para se cadastrar em {academy.name}. Depois o professor confirma o seu cadastro.
        </p>
        {erro ? (
          <p className="notice" role="alert">
            Não deu para entrar. Tente de novo.
          </p>
        ) : null}
        <GoogleSignIn inviteCode={code} />
      </main>
    );
  }

  const session = await auth.api.getSession({ headers: await headers() });
  return (
    <div className="shell">
      <main className="main">
        <section className="section">
          <h1>Cadastro em {academy.name}</h1>
          <p className="muted">
            Preencha os seus dados. Para crianças, preencha com os dados da criança. O professor confere a faixa e confirma o cadastro.
          </p>
          <p className="muted">Conta Google: {session?.user.email}</p>
          <StudentForm
            action={signUp.bind(null, code)}
            submitLabel="Enviar cadastro"
            canEditHealth
            isSignup
            values={{
              name: session?.user.name ?? '',
              nickname: null,
              email: '',
              birthDate: null,
              phone: null,
              emergencyContact: null,
              healthNotes: null,
              belt: 'white',
              degree: 0,
              degreeSince: dateInTimeZone(new Date()),
              cameFromOtherAcademy: false,
            }}
          />
        </section>
        <SignOut className="button ghost" />
      </main>
    </div>
  );
}
