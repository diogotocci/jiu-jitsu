import { NavBar, type NavIcon } from '@/components/nav-bar';
import { Topbar } from '@/components/topbar';
import { getViewer, requireStaff } from '@/server/session';

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
  const member = await requireStaff();
  const viewer = await getViewer();
  const alsoTrains = viewer?.kind === 'staff' && viewer.students.length > 0;
  const links: { href: string; label: string; icon: NavIcon }[] = [
    { href: '/professor', label: 'Aulas', icon: 'classes' },
    { href: '/professor/alunos', label: 'Alunos', icon: 'students' },
    { href: '/professor/grade', label: 'Grade', icon: 'schedule' },
    { href: '/professor/regras', label: 'Regras', icon: 'rules' },
    { href: '/professor/equipe', label: 'Equipe', icon: 'team' },
  ];

  return (
    <div className="shell">
      <Topbar title={member.name} switchTo={alsoTrains ? { href: '/aluno', label: 'Ver como aluno' } : undefined} />
      <main className="main">{children}</main>
      <NavBar links={links} />
    </div>
  );
}
