import { describe, expect, it } from 'vitest';
import { getPhoto, photoInput, removePhoto, savePhoto } from './photos';
import { createTestDb, insertStudent } from './test-db';

const tinyJpeg = `data:image/jpeg;base64,${Buffer.from('fake-jpeg-bytes').toString('base64')}`;

describe('photos', () => {
  it('saves, replaces and removes a student photo inside the academy', async () => {
    const { db, academyId } = await createTestDb();
    const student = await insertStudent(db, academyId);
    expect(await savePhoto(db, { academyId, studentId: student.id, dataUrl: tinyJpeg })).toBe(true);
    expect(await savePhoto(db, { academyId, studentId: student.id, dataUrl: tinyJpeg })).toBe(true);
    const photo = await getPhoto(db, student.id);
    expect(photo).toMatchObject({ academyId, mimeType: 'image/jpeg' });
    expect(photo?.bytes.toString()).toBe('fake-jpeg-bytes');
    await removePhoto(db, { academyId, studentId: student.id });
    expect(await getPhoto(db, student.id)).toBeNull();
  });

  it('refuses another academy and anything that is not a small image', async () => {
    const { db, academyId } = await createTestDb();
    const student = await insertStudent(db, academyId);
    expect(await savePhoto(db, { academyId: crypto.randomUUID(), studentId: student.id, dataUrl: tinyJpeg })).toBe(false);
    expect(photoInput.safeParse('data:text/html;base64,PGI+').success).toBe(false);
    expect(photoInput.safeParse(`data:image/jpeg;base64,${'A'.repeat(400_000)}`).success).toBe(false);
  });
});
