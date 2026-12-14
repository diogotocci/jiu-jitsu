import { redirect } from 'next/navigation';
import { getStaffMember } from '@/server/session';

export default async function HomePage() {
  redirect((await getStaffMember()) ? '/professor' : '/entrar');
}
