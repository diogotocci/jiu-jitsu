import { PGlite } from '@electric-sql/pglite';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { academies, students } from '../db/schema';
import * as schema from '../db/schema';
import type { Database } from '../db/types';

/** In-memory Postgres with the real migrations applied, plus one academy. Synthetic data only. */
export async function createTestDb() {
  const db = drizzle(new PGlite(), { schema });
  await migrate(db, { migrationsFolder: 'drizzle' });
  const [academy] = await db.insert(academies).values({ name: 'Academia Teste' }).returning();
  const typed: Database = db;
  return { db: typed, academyId: academy.id };
}

export async function insertStudent(db: Database, academyId: string, overrides: Partial<typeof students.$inferInsert> = {}) {
  const [student] = await db
    .insert(students)
    .values({
      academyId,
      name: 'Aluno Exemplo',
      email: 'aluno@example.com',
      belt: 'white',
      degreeSince: '2026-01-01',
      ...overrides,
    })
    .returning();
  return student;
}
