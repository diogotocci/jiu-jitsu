import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';
import * as schema from '../db/schema';
import type { Database } from '../db/types';
import { findViewerByEmail } from '../server/viewer';

/**
 * Google sign-in for everyone. An account is created only for e-mails the teacher registered (staff or student),
 * so there is no sign-up step. Accounts created before Google (e-mail and password) are linked to the Google
 * sign-in by e-mail, keeping the same user.
 */
export function createAuth(db: Database) {
  return betterAuth({
    // Preview deployments on Vercel have their own URL; production sets BETTER_AUTH_URL.
    baseURL: process.env.BETTER_AUTH_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined),
    database: drizzleAdapter(db, { provider: 'pg', schema }),
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID ?? '',
        clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
        prompt: 'select_account',
      },
    },
    account: { accountLinking: { enabled: true, trustedProviders: ['google'] } },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => (await findViewerByEmail(db, user.email)).kind !== 'unknown',
        },
      },
    },
    plugins: [nextCookies()],
  });
}

export type Auth = ReturnType<typeof createAuth>;
