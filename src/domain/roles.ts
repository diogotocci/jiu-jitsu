export const STAFF_ROLES = ['teacher', 'admin', 'instructor'] as const;
export type StaffRole = (typeof STAFF_ROLES)[number];

export const ROLE_LABELS: Record<StaffRole, string> = { teacher: 'Professor', admin: 'Admin', instructor: 'Monitor' };

/** Admins have the same powers as teachers; the role only changes the label (for people who help run the app). */
export function canManage(role: StaffRole): boolean {
  return role !== 'instructor';
}
