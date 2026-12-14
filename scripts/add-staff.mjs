// Registers a teacher or instructor so they can sign in with Google.
// Usage: node --env-file=.env scripts/add-staff.mjs <email> "<name>" [teacher|instructor] ["<academy name>"]
// Creates the academy on first run. Safe to run again: an existing e-mail is updated.
import postgres from 'postgres';

const [email, name, role = 'teacher', academyName = 'Davi Caramalho Jiu-Jitsu'] = process.argv.slice(2);

if (!email || !name || !['teacher', 'instructor'].includes(role)) {
  console.error('ERROR usage: node scripts/add-staff.mjs <email> "<name>" [teacher|instructor] ["<academy name>"]');
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error('ERROR DATABASE_URL is not set');
  process.exit(1);
}

const sql = postgres(process.env.DATABASE_URL, { prepare: false });
try {
  let [academy] = await sql`select id from academies order by created_at limit 1`;
  if (!academy) [academy] = await sql`insert into academies (name) values (${academyName}) returning id`;
  await sql`
    insert into staff (academy_id, email, name, role)
    values (${academy.id}, ${email.trim().toLowerCase()}, ${name}, ${role})
    on conflict (email) do update set name = excluded.name, role = excluded.role`;
  console.log(`SUCCESS ${role} registered`);
} finally {
  await sql.end();
}
