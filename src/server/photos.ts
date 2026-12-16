import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import { studentPhotos, students } from '../db/schema';
import type { Database } from '../db/types';

/** The browser shrinks photos to about 320px before sending, so 300 KB of base64 is plenty. */
export const photoInput = z
  .string()
  .max(300_000, 'Foto grande demais')
  .regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/, 'Envie uma imagem');

export async function savePhoto(
  db: Database,
  { academyId, studentId, dataUrl }: { academyId: string; studentId: string; dataUrl: string },
) {
  return db.transaction(async (tx) => {
    const [student] = await tx
      .update(students)
      .set({ photoUpdatedAt: new Date() })
      .where(and(eq(students.academyId, academyId), eq(students.id, studentId)))
      .returning({ id: students.id });
    if (!student) return false;
    await tx.insert(studentPhotos).values({ studentId, dataUrl }).onConflictDoUpdate({ target: studentPhotos.studentId, set: { dataUrl } });
    return true;
  });
}

export async function removePhoto(db: Database, { academyId, studentId }: { academyId: string; studentId: string }) {
  const [student] = await db
    .update(students)
    .set({ photoUpdatedAt: null })
    .where(and(eq(students.academyId, academyId), eq(students.id, studentId)))
    .returning({ id: students.id });
  if (student) await db.delete(studentPhotos).where(eq(studentPhotos.studentId, studentId));
}

/** The photo as bytes, with the academy so the caller can check who may see it. */
export async function getPhoto(db: Database, studentId: string) {
  const [row] = await db
    .select({ academyId: students.academyId, dataUrl: studentPhotos.dataUrl })
    .from(studentPhotos)
    .innerJoin(students, eq(students.id, studentPhotos.studentId))
    .where(eq(studentPhotos.studentId, studentId));
  if (!row) return null;
  const [header, base64] = row.dataUrl.split(',');
  return { academyId: row.academyId, mimeType: header.slice(5, header.indexOf(';')), bytes: Buffer.from(base64, 'base64') };
}
