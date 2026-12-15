// Registers a teacher, admin or instructor, who then signs in with the Google account of that e-mail.
// Usage: node --env-file=.env scripts/add-staff.mjs <email> "<name>" [teacher|admin|instructor]
// Creates the academy on first run. Running it again for the same e-mail updates the name and role.
// After the first teacher, the team screen in the app does the same.
import postgres from 'postgres';

const ACADEMY_NAME = 'Davi Caramalho Jiu-Jitsu';

const [rawEmail, name, role = 'teacher'] = process.argv.slice(2);
if (!rawEmail || !name || !['teacher', 'admin', 'instructor'].includes(role)) {
  console.error('ERROR usage: node scripts/add-staff.mjs <email> "<name>" [teacher|admin|instructor]');
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error('ERROR DATABASE_URL is not set');
  process.exit(1);
}

const sql = postgres(process.env.DATABASE_URL, { prepare: false });
try {
  let [academy] = await sql`select id from academies order by created_at limit 1`;
  if (!academy) [academy] = await sql`insert into academies (name) values (${ACADEMY_NAME}) returning id`;
  await sql`
    insert into staff (academy_id, email, name, role)
    values (${academy.id}, ${rawEmail.trim().toLowerCase()}, ${name}, ${role})
    on conflict (email) do update set name = excluded.name, role = excluded.role`;
  console.log(`SUCCESS ${role} registered`);
} finally {
  await sql.end();
}
