// Registers a teacher or instructor and sets their password, so they can sign in.
// Usage: node --env-file=.env scripts/add-staff.mjs <email> "<name>" [teacher|instructor]
// The password is asked for on the terminal, or read from STAFF_PASSWORD for non-interactive runs.
// Creates the academy on first run. Running it again for the same e-mail updates the name and role and
// resets the password (use it when someone forgets theirs).
import { randomUUID } from 'node:crypto';
import { createInterface } from 'node:readline/promises';
import { hashPassword } from 'better-auth/crypto';
import postgres from 'postgres';

const MIN_PASSWORD_LENGTH = 8;
const ACADEMY_NAME = 'Davi Caramalho Jiu-Jitsu';

function fail(message) {
  console.error(`ERROR ${message}`);
  process.exit(1);
}

async function readPassword() {
  if (process.env.STAFF_PASSWORD) return process.env.STAFF_PASSWORD;
  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return await terminal.question(`Password (at least ${MIN_PASSWORD_LENGTH} characters): `);
  } finally {
    terminal.close();
  }
}

const [rawEmail, name, role = 'teacher'] = process.argv.slice(2);
if (!rawEmail || !name || !['teacher', 'instructor'].includes(role)) {
  fail('usage: node scripts/add-staff.mjs <email> "<name>" [teacher|instructor]');
}
if (!process.env.DATABASE_URL) fail('DATABASE_URL is not set');

const email = rawEmail.trim().toLowerCase();
const password = await readPassword();
if (password.length < MIN_PASSWORD_LENGTH) fail(`password must have at least ${MIN_PASSWORD_LENGTH} characters`);
const passwordHash = await hashPassword(password);

const sql = postgres(process.env.DATABASE_URL, { prepare: false });
try {
  await sql.begin(async (tx) => {
    let [academy] = await tx`select id from academies order by created_at limit 1`;
    if (!academy) [academy] = await tx`insert into academies (name) values (${ACADEMY_NAME}) returning id`;
    await tx`
      insert into staff (academy_id, email, name, role)
      values (${academy.id}, ${email}, ${name}, ${role})
      on conflict (email) do update set name = excluded.name, role = excluded.role`;

    // Auth tables follow Better Auth's layout: one user per e-mail, with a "credential" account holding the hash.
    let [user] = await tx`select id from "user" where email = ${email}`;
    if (!user) {
      [user] = await tx`
        insert into "user" (id, name, email, email_verified)
        values (${randomUUID()}, ${name}, ${email}, true) returning id`;
    }
    const updated = await tx`
      update account set password = ${passwordHash}, updated_at = now()
      where user_id = ${user.id} and provider_id = 'credential'`;
    if (updated.count === 0) {
      await tx`
        insert into account (id, account_id, provider_id, user_id, password)
        values (${randomUUID()}, ${user.id}, 'credential', ${user.id}, ${passwordHash})`;
    }
    // A password reset signs the person out everywhere.
    await tx`delete from session where user_id = ${user.id}`;
  });
  console.log(`SUCCESS ${role} registered with a new password`);
} finally {
  await sql.end();
}
