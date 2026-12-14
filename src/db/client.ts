import 'server-only';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

function connect() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  // prepare: false keeps the driver compatible with pooled (PgBouncer) connection strings on Vercel.
  return drizzle(postgres(url, { prepare: false, max: 5 }), { schema });
}

const globalForDb = globalThis as typeof globalThis & { jiuJitsuDb?: ReturnType<typeof connect> };

export function getDb() {
  globalForDb.jiuJitsuDb ??= connect();
  return globalForDb.jiuJitsuDb;
}
