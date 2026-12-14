import { boolean, date, index, integer, pgTable, primaryKey, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core';

export * from './auth-schema';

const id = () => uuid('id').primaryKey().defaultRandom();
const createdAt = () => timestamp('created_at', { withTimezone: true }).notNull().defaultNow();

// Every domain row belongs to an academy so the app can serve other academies later (requirements 3.16).
export const academies = pgTable('academies', {
  id: id(),
  name: text('name').notNull(),
  createdAt: createdAt(),
});

const academyId = () =>
  uuid('academy_id')
    .notNull()
    .references(() => academies.id, { onDelete: 'cascade' });

/** Teachers and instructors. Matched to a Google sign-in by e-mail. */
export const staff = pgTable(
  'staff',
  {
    id: id(),
    academyId: academyId(),
    email: text('email').notNull(),
    name: text('name').notNull(),
    role: text('role', { enum: ['teacher', 'instructor'] }).notNull(),
    createdAt: createdAt(),
  },
  (table) => [uniqueIndex('staff_email_unique').on(table.email)],
);

/**
 * A student registered by the teacher. `email` is the sign-in e-mail: the student's own, or a guardian's for
 * kids, so one e-mail may reach several students.
 */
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
    belt: text('belt').notNull(),
    degree: integer('degree').notNull().default(0),
    // Attendance in the current degree counts classes on or after this date.
    degreeSince: date('degree_since').notNull(),
    cameFromOtherAcademy: boolean('came_from_other_academy').notNull().default(false),
    archivedAt: timestamp('archived_at', { withTimezone: true }),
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
    createdAt: createdAt(),
  },
  (table) => [index('feedbacks_student_created_idx').on(table.studentId, table.createdAt)],
);
