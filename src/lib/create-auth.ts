import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';
import { MIN_PASSWORD_LENGTH } from '../domain/password';
import * as schema from '../db/schema';
import type { Database } from '../db/types';

/**
 * E-mail and password for the teacher and instructors. There is no public sign-up: accounts are created by the
 * teacher on the team screen or by scripts/add-staff.mjs. Students do not sign in in the MVP.
 */
export function createAuth(db: Database) {
  return betterAuth({
    // Preview deployments on Vercel have their own URL; production sets BETTER_AUTH_URL.
    baseURL: process.env.BETTER_AUTH_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined),
    database: drizzleAdapter(db, { provider: 'pg', schema }),
    emailAndPassword: { enabled: true, disableSignUp: true, minPasswordLength: MIN_PASSWORD_LENGTH },
    plugins: [nextCookies()],
  });
}

export type Auth = ReturnType<typeof createAuth>;
