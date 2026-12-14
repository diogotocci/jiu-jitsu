import 'server-only';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { getDb } from '../db/client';
import { auth } from '../lib/auth';
import { findStaffByEmail } from './viewer';

/**
 * The signed-in staff member, resolved once per request. Access is re-checked on every request, so removing
 * someone from the staff list blocks them right away.
 */
export const getStaffMember = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  return findStaffByEmail(getDb(), session.user.email);
});

export async function requireStaff() {
  const member = await getStaffMember();
  if (!member) redirect('/entrar');
  return member;
}

/** Only the head teacher edits students and the schedule; instructors record attendance and feedback. */
export async function requireTeacher() {
  const member = await requireStaff();
  if (member.role !== 'teacher') redirect('/professor');
  return member;
}
