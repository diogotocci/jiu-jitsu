import type { Viewer } from './viewer';

/** The academy whose student photo this viewer may see or change: staff see their academy, students only themselves. */
export function photoAcademyFor(viewer: Viewer | null, studentId: string): string | null {
  if (!viewer || viewer.kind === 'unknown' || viewer.kind === 'pending') return null;
  const own = viewer.students.find((student) => student.id === studentId);
  if (own) return own.academyId;
  return viewer.kind === 'staff' ? viewer.member.academyId : null;
}
