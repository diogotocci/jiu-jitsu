import { redirect } from 'next/navigation';
import { getViewer } from '@/server/session';

export default async function HomePage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/entrar');
  if (viewer.kind === 'staff') redirect('/professor');
  if (viewer.kind === 'student') redirect('/aluno');
  redirect('/entrar?erro=sem-cadastro');
}
