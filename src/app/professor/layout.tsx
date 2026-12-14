import { NavBar } from '@/components/nav-bar';
import Link from 'next/link';
import { requireStaff } from '@/server/session';

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
  const member = await requireStaff();
  const links = [{ href: '/professor', label: 'Aulas' }];
  if (member.role === 'teacher') {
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
        <Link className="button small ghost" href="/professor/conta">
          Minha conta
        </Link>
      </header>
      <main className="main">{children}</main>
      <NavBar links={links} />
    </div>
  );
}
