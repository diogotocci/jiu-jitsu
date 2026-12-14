import { existsSync } from 'node:fs';
import { defineConfig } from 'drizzle-kit';

// Local runs read .env; on Vercel or CI the variables come from the environment.
if (existsSync('.env')) process.loadEnvFile('.env');

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: { url: process.env.DATABASE_URL ?? '' },
});
