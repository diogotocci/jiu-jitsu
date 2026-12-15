// Vercel runs this instead of `build`. Production deploys apply pending migrations first, so a deploy never
// ships code that expects columns the database does not have yet. Preview deploys skip it: their branch code
// is not merged and must not change the production schema.
import { execSync } from 'node:child_process';

const run = (command) => execSync(command, { stdio: 'inherit' });

if (process.env.VERCEL_ENV === 'production') {
  console.log('INFO applying database migrations');
  run('pnpm db:migrate');
} else {
  console.log(`INFO skipping migrations for VERCEL_ENV=${process.env.VERCEL_ENV ?? 'unset'}`);
}
run('pnpm build');
