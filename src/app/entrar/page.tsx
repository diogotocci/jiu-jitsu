import Image from 'next/image';
import { redirect } from 'next/navigation';
import { GoogleSignIn } from '@/components/google-sign-in';
import { SignOut } from '@/components/sign-out';
import { getViewer } from '@/server/session';

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const viewer = await getViewer();
  if (viewer && viewer.kind !== 'unknown') redirect('/');
  const { erro } = await searchParams;
  // Either Google refused to create an account for an unregistered e-mail, or the signed-in e-mail lost access.
  const isUnregistered = erro === 'sem-cadastro' || viewer?.kind === 'unknown';

  return (
    <main className="shell signin">
      <Image className="signin-logo" src="/logo.png" width={176} height={176} alt="Davi Caramalho Jiu-Jitsu Brasileiro" priority />
      <h1>Davi Caramalho Jiu-Jitsu</h1>
      <p className="muted">Presença, feedback e progresso dos treinos.</p>
      {isUnregistered ? (
        <p className="notice" role="alert">
          <strong>Conta não encontrada.</strong> Fale com o professor para cadastrar o e-mail que você usa no Google.
        </p>
      ) : null}
      {viewer?.kind === 'unknown' ? <SignOut className="button ghost" /> : <GoogleSignIn />}
    </main>
  );
}
