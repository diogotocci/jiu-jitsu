import Image from 'next/image';
import { redirect } from 'next/navigation';
import { SignInForm } from '@/components/sign-in-form';
import { SignOut } from '@/components/sign-out';
import { auth } from '@/lib/auth';
import { getStaffMember } from '@/server/session';
import { headers } from 'next/headers';

export default async function SignInPage() {
  if (await getStaffMember()) redirect('/professor');
  // Signed in but no longer on the staff list: offer to sign out instead of the form.
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <main className="shell signin">
      <Image className="signin-logo" src="/logo.png" width={176} height={176} alt="Davi Caramalho Jiu-Jitsu Brasileiro" priority />
      <h1>Davi Caramalho Jiu-Jitsu</h1>
      <p className="muted">Presença e feedback dos treinos.</p>
      {session ? (
        <>
          <p className="notice" role="alert">
            Esse acesso foi removido. Fale com o professor.
          </p>
          <SignOut className="button ghost" />
        </>
      ) : (
        <SignInForm />
      )}
    </main>
  );
}
