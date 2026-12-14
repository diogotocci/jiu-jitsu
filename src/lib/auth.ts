import 'server-only';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';
import { getDb } from '../db/client';
import * as schema from '../db/schema';

/**
 * E-mail and password for the teacher and instructors. There is no public sign-up: accounts and passwords are
 * created by scripts/add-staff.mjs. Students do not sign in in the MVP.
 */
export const auth = betterAuth({
  // Preview deployments on Vercel have their own URL; production sets BETTER_AUTH_URL.
  baseURL: process.env.BETTER_AUTH_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined),
  database: drizzleAdapter(getDb(), { provider: 'pg', schema }),
  emailAndPassword: { enabled: true, disableSignUp: true },
  plugins: [nextCookies()],
});
