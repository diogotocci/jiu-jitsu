import { redirect } from 'next/navigation';
import { GoogleSignIn } from '@/components/google-sign-in';
import { SignOut } from '@/components/sign-out';
import { getViewer } from '@/server/session';

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const viewer = await getViewer();
  if (viewer && viewer.kind !== 'unknown') redirect('/');
  const { erro } = await searchParams;
  const isUnregistered = erro === 'sem-cadastro' || viewer?.kind === 'unknown';

  return (
    <main className="shell signin">
      <div className="signin-seal" aria-hidden="true">
        DC
      </div>
      <h1>Davi Caramalho Jiu-Jitsu</h1>
      <p className="muted">Suas presenças e o feedback dos treinos.</p>
      {isUnregistered ? (
        <div className="notice" role="alert">
          <p>
            <strong>Esse e-mail não está cadastrado.</strong> Peça ao professor para cadastrar o e-mail que você usa no Google e tente de
            novo.
          </p>
        </div>
      ) : null}
      {viewer?.kind === 'unknown' ? <SignOut className="button ghost" /> : <GoogleSignIn />}
    </main>
  );
}
