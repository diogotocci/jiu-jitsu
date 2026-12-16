import { boolean, date, index, integer, jsonb, pgTable, primaryKey, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core';

import { STAFF_ROLES } from '../domain/roles';
import { DEFAULT_PROGRESS_RULES, type ProgressRules } from '../domain/progress';

export * from './auth-schema';

const id = () => uuid('id').primaryKey().defaultRandom();
const createdAt = () => timestamp('created_at', { withTimezone: true }).notNull().defaultNow();

// Every domain row belongs to an academy so the app can serve other academies later (requirements 3.16).
export const academies = pgTable('academies', {
  id: id(),
  name: text('name').notNull(),
  progressRules: jsonb('progress_rules').$type<ProgressRules>().notNull().default(DEFAULT_PROGRESS_RULES),
  // Secret part of the sign-up link the teacher shares with new students. Rotating it kills the old link.
  inviteCode: text('invite_code').unique(),
  createdAt: createdAt(),
});

const academyId = () =>
  uuid('academy_id')
    .notNull()
    .references(() => academies.id, { onDelete: 'cascade' });

/** Teachers, admins and instructors. Matched to the auth user by e-mail. */
export const staff = pgTable(
  'staff',
  {
    id: id(),
    academyId: academyId(),
    email: text('email').notNull(),
    name: text('name').notNull(),
    role: text('role', { enum: STAFF_ROLES }).notNull(),
    createdAt: createdAt(),
  },
  (table) => [uniqueIndex('staff_email_unique').on(table.email)],
);

/** A student registered by the teacher. Students do not sign in yet; `email` is required so they can later. */
export const students = pgTable(
  'students',
  {
    id: id(),
    academyId: academyId(),
    name: text('name').notNull(),
    nickname: text('nickname'),
    email: text('email').notNull(),
    birthDate: date('birth_date'),
    phone: text('phone'),
    emergencyContact: text('emergency_contact'),
    healthNotes: text('health_notes'),
    // Health plan and where to take the student in an emergency (requirements 3.2). Edited like healthNotes.
    healthPlan: text('health_plan'),
    guardianName: text('guardian_name'),
    weightKg: integer('weight_kg'),
    academyStartDate: date('academy_start_date'),
    bjjStartDate: date('bjj_start_date'),
    previousAcademy: text('previous_academy'),
    goal: text('goal'),
    trainingsPerWeek: integer('trainings_per_week'),
    belt: text('belt').notNull(),
    degree: integer('degree').notNull().default(0),
    // Attendance in the current degree counts classes on or after this date.
    degreeSince: date('degree_since').notNull(),
    cameFromOtherAcademy: boolean('came_from_other_academy').notNull().default(false),
    // Fixed comments (requirements 3.6): free text the teacher rewrites over time, no history.
    improvementNotes: text('improvement_notes'),
    strengthNotes: text('strength_notes'),
    studySuggestions: text('study_suggestions'),
    // Only staff ever see these.
    internalNotes: text('internal_notes'),
    // Progress bar adjustments (requirements 3.8): bonus or penalty in classes, and the lock ceiling.
    progressAdjustment: integer('progress_adjustment').notNull().default(0),
    progressLockedPercent: integer('progress_locked_percent'),
    // Injury pause: the bar does not drop for inactivity, and the student is not listed as missing.
    injuryPausedSince: date('injury_paused_since'),
    injuryResumedOn: date('injury_resumed_on'),
    // Set when the student has a photo (stored in student_photos); also busts the image cache.
    photoUpdatedAt: timestamp('photo_updated_at', { withTimezone: true }),
    archivedAt: timestamp('archived_at', { withTimezone: true }),
    // Set while a student who signed up through the invite link waits for the teacher's approval.
    pendingSince: timestamp('pending_since', { withTimezone: true }),
    createdAt: createdAt(),
  },
  (table) => [index('students_email_idx').on(table.email), index('students_academy_idx').on(table.academyId)],
);

/** Recurring weekly class in the schedule. */
export const classSlots = pgTable('class_slots', {
  id: id(),
  academyId: academyId(),
  weekday: integer('weekday').notNull(),
  startTime: text('start_time').notNull(),
  title: text('title').notNull(),
  location: text('location'),
  instructorId: uuid('instructor_id').references(() => staff.id, { onDelete: 'set null' }),
  createdAt: createdAt(),
});

/** A class that happened on a date; attendance and feedback hang off it. */
export const classSessions = pgTable(
  'class_sessions',
  {
    id: id(),
    academyId: academyId(),
    slotId: uuid('slot_id').references(() => classSlots.id, { onDelete: 'set null' }),
    date: date('date').notNull(),
    startTime: text('start_time').notNull(),
    title: text('title').notNull(),
    location: text('location'),
    instructorId: uuid('instructor_id').references(() => staff.id, { onDelete: 'set null' }),
    createdAt: createdAt(),
  },
  (table) => [
    uniqueIndex('class_sessions_slot_date_unique').on(table.slotId, table.date),
    index('class_sessions_academy_date_idx').on(table.academyId, table.date),
  ],
);

export const attendances = pgTable(
  'attendances',
  {
    sessionId: uuid('session_id')
      .notNull()
      .references(() => classSessions.id, { onDelete: 'cascade' }),
    studentId: uuid('student_id')
      .notNull()
      .references(() => students.id, { onDelete: 'cascade' }),
    recordedBy: uuid('recorded_by').references(() => staff.id, { onDelete: 'set null' }),
    createdAt: createdAt(),
  },
  (table) => [primaryKey({ columns: [table.sessionId, table.studentId] }), index('attendances_student_idx').on(table.studentId)],
);

/** Per-class feedback. Expires seven days after it was written; the student never sees the author. */
export const feedbacks = pgTable(
  'feedbacks',
  {
    id: id(),
    sessionId: uuid('session_id')
      .notNull()
      .references(() => classSessions.id, { onDelete: 'cascade' }),
    studentId: uuid('student_id')
      .notNull()
      .references(() => students.id, { onDelete: 'cascade' }),
    authorId: uuid('author_id').references(() => staff.id, { onDelete: 'set null' }),
    kind: text('kind', { enum: ['positive', 'improve'] }).notNull(),
    body: text('body').notNull(),
    // The student's answer (requirements 7.9). One per feedback, editable, and deleted with it.
    reply: text('reply'),
    repliedAt: timestamp('replied_at', { withTimezone: true }),
    createdAt: createdAt(),
  },
  (table) => [index('feedbacks_student_created_idx').on(table.studentId, table.createdAt)],
);

/** Degree and belt history: one row per promotion, with who gave it (requirements 3.7). */
export const promotions = pgTable(
  'promotions',
  {
    id: id(),
    studentId: uuid('student_id')
      .notNull()
      .references(() => students.id, { onDelete: 'cascade' }),
    belt: text('belt').notNull(),
    degree: integer('degree').notNull(),
    date: date('date').notNull(),
    promotedBy: uuid('promoted_by').references(() => staff.id, { onDelete: 'set null' }),
    createdAt: createdAt(),
  },
  (table) => [index('promotions_student_idx').on(table.studentId)],
);

/** Small JPEG (data URL) shown on the roll call. Kept apart so student queries stay light. */
export const studentPhotos = pgTable('student_photos', {
  studentId: uuid('student_id')
    .primaryKey()
    .references(() => students.id, { onDelete: 'cascade' }),
  dataUrl: text('data_url').notNull(),
});
