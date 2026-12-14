'use client';

import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

export function SignOut({ className = 'link-button' }: { className?: string }) {
  const router = useRouter();

  async function signOut() {
    await authClient.signOut();
    router.replace('/entrar');
  }

  return (
    <button type="button" className={className} onClick={signOut}>
      Sair
    </button>
  );
}
