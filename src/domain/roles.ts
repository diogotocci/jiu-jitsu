export const STAFF_ROLES = ['teacher', 'admin', 'instructor'] as const;
export type StaffRole = (typeof STAFF_ROLES)[number];

export const ROLE_LABELS: Record<StaffRole, string> = { teacher: 'Professor', admin: 'Admin', instructor: 'Monitor' };

/**
 * Everyone on the team has the same powers (Davi, 15/12/2026), except health data: only teachers edit it, and
 * admins count as teachers. Instructors still see it.
 */
export function canEditHealth(role: StaffRole): boolean {
  return role !== 'instructor';
}
