import 'server-only';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';
import { getDb } from '../db/client';
import * as schema from '../db/schema';
import { findViewerByEmail } from '../server/viewer';

/**
 * Google sign-in only. An account is created only for e-mails the teacher registered (staff or student),
 * which replaces a separate "student signs up, teacher approves" step.
 */
export const auth = betterAuth({
  // Preview deployments on Vercel have their own URL; production sets BETTER_AUTH_URL.
  baseURL: process.env.BETTER_AUTH_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined),
  database: drizzleAdapter(getDb(), { provider: 'pg', schema }),
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
      prompt: 'select_account',
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => (await findViewerByEmail(getDb(), user.email)).kind !== 'unknown',
      },
    },
  },
  plugins: [nextCookies()],
});
