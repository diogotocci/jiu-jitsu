import 'server-only';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { getDb } from '../db/client';
import { auth } from '../lib/auth';
import { canManage } from '../domain/roles';
import { findViewerByEmail, type Viewer } from './viewer';

/**
 * The signed-in person, resolved once per request. Access is re-checked on every request, so removing someone
 * from the team or archiving a student blocks them right away.
 */
export const getViewer = cache(async (): Promise<Viewer | null> => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  return findViewerByEmail(getDb(), session.user.email);
});

export async function requireStaff() {
  const viewer = await getViewer();
  if (viewer?.kind !== 'staff') redirect('/');
  return viewer.member;
}

/** Only teachers and admins edit students and the schedule; instructors record attendance and feedback. */
export async function requireTeacher() {
  const member = await requireStaff();
  if (!canManage(member.role)) redirect('/professor');
  return member;
}
