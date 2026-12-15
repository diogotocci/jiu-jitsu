import { NavBar } from '@/components/nav-bar';
import { SignOut } from '@/components/sign-out';
import { canManage } from '@/domain/roles';
import { requireStaff } from '@/server/session';

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
  const member = await requireStaff();
  const links = [{ href: '/professor', label: 'Aulas' }];
  if (canManage(member.role)) {
    links.push(
      { href: '/professor/alunos', label: 'Alunos' },
      { href: '/professor/grade', label: 'Grade' },
      { href: '/professor/regras', label: 'Regras' },
      { href: '/professor/equipe', label: 'Equipe' },
    );
  }

  return (
    <div className="shell">
      <header className="topbar">
        <strong>{member.name}</strong>
        <SignOut className="button small ghost" />
      </header>
      <main className="main">{children}</main>
      <NavBar links={links} />
    </div>
  );
}
