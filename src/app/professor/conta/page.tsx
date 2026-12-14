import { ChangePasswordForm } from '@/components/change-password-form';
import { SignOut } from '@/components/sign-out';
import { requireStaff } from '@/server/session';

export default async function AccountPage() {
  const member = await requireStaff();

  return (
    <>
      <section className="section">
        <h1>Minha conta</h1>
        <p className="muted">
          {member.name}, {member.email}
        </p>
      </section>
      <section className="section">
        <h2>Trocar senha</h2>
        <ChangePasswordForm />
      </section>
      <SignOut className="button ghost" />
    </>
  );
}
