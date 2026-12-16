import { describe, expect, it } from 'vitest';
import { staff } from '../db/schema';
import { createTestDb, insertStudent } from './test-db';
import { findViewerByEmail, isUuid } from './viewer';

describe('findViewerByEmail', () => {
  it('recognizes staff regardless of e-mail case and spaces', async () => {
    const { db, academyId } = await createTestDb();
    await db.insert(staff).values({ academyId, email: 'prof@example.com', name: 'Prof', role: 'teacher' });
    const viewer = await findViewerByEmail(db, ' Prof@Example.com ');
    expect(viewer.kind === 'staff' && viewer.member.name).toBe('Prof');
  });

  it('returns every active student linked to a guardian e-mail', async () => {
    const { db, academyId } = await createTestDb();
    await insertStudent(db, academyId, { name: 'Filho A', email: 'resp@example.com' });
    await insertStudent(db, academyId, { name: 'Filho B', email: 'resp@example.com' });
    await insertStudent(db, academyId, { name: 'Arquivado', email: 'resp@example.com', archivedAt: new Date() });
    const viewer = await findViewerByEmail(db, 'resp@example.com');
    expect(viewer.kind === 'student' && viewer.students.map((student) => student.name)).toEqual(['Filho A', 'Filho B']);
  });

  it('prefers the staff role when the e-mail is also a student', async () => {
    const { db, academyId } = await createTestDb();
    await db.insert(staff).values({ academyId, email: 'monitor@example.com', name: 'Monitor', role: 'instructor' });
    await insertStudent(db, academyId, { name: 'Monitor Aluno', email: 'monitor@example.com' });
    const viewer = await findViewerByEmail(db, 'monitor@example.com');
    expect(viewer.kind).toBe('staff');
    // Staff who also train keep their student records, to open their own student view.
    expect(viewer.kind === 'staff' && viewer.students.map((student) => student.name)).toEqual(['Monitor Aluno']);
  });

  it('does not recognize e-mails the teacher has not registered', async () => {
    const { db } = await createTestDb();
    expect((await findViewerByEmail(db, 'stranger@example.com')).kind).toBe('unknown');
  });
});

describe('isUuid', () => {
  it('accepts UUIDs and rejects anything else from the URL', () => {
    expect(isUuid('3076a53f-fe86-4750-9111-749915b4321a')).toBe(true);
    expect(isUuid("1' or '1'='1")).toBe(false);
  });
});
