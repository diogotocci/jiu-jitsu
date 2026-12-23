# Graph Report - jiu-jitsu  (2026-12-23)

## Corpus Check
- 130 files · ~45,695 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 625 nodes · 1703 edges · 26 communities (22 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9fec92af`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Coding Standards
- package.json
- agent-tooling.test.mjs
- updates
- professor/page.tsx
- ci.yml
- schema.ts
- 3. Requisitos por área
- getDb
- .prettierrc.json
- Workflow: skills that apply automatically
- minimal-code.md
- VENDORED.md
- aula/[id]/page.tsx
- alunos/[id]/page.tsx
- compilerOptions
- scripts
- session.ts
- eslint.config.mjs
- dependencies
- server/progress.ts
- postgres
- alunos/page.tsx
- better-auth
- student-summary.tsx

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 60 edges
2. `requireStaff()` - 45 edges
3. `next` - 28 edges
4. `dateInTimeZone()` - 24 edges
5. `vitest` - 20 edges
6. `ActionForm()` - 20 edges
7. `getViewer` - 20 edges
8. `Coding Standards` - 20 edges
9. `StudentPage()` - 18 edges
10. `ClassSessionPage()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `3. Projeto` --references--> `canEditHealth()`  [INFERRED]
  AGENTS.md → src/domain/roles.ts
- `3. Projeto` --references--> `requireStaff()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `replyFeedback()` --calls--> `getDb()`  [EXTRACTED]
  src/app/aluno/actions.ts → src/db/client.ts
- `replyFeedback()` --calls--> `replyToFeedback()`  [EXTRACTED]
  src/app/aluno/actions.ts → src/server/feedback.ts
- `StudentHomePage()` --calls--> `RankSummary()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/components/student-summary.tsx

## Import Cycles
- None detected.

## Communities (26 total, 4 thin omitted)

### Community 0 - "Coding Standards"
Cohesion: 0.10
Nodes (20): AI attribution, Coding Standards, Comments, Commits and branches, Completion quality, Configuration, Dependencies, Emojis (+12 more)

### Community 1 - "package.json"
Cohesion: 0.11
Nodes (23): devDependencies, drizzle-kit@^0.31.11, @electric-sql/pglite@^0.6.3, prettier@^3.10.1, @types/node@^22.20.8, @types/react@^19.3.4, @types/react-dom@^19.3.0, typescript@~6.0.3 (+15 more)

### Community 2 - "agent-tooling.test.mjs"
Cohesion: 0.08
Nodes (15): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+7 more)

### Community 3 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 4 - "professor/page.tsx"
Cohesion: 0.17
Nodes (21): ClassesPage(), ClassTitle(), callName(), Props, TeacherDashboard(), ATTENDANCE_WINDOW_DAYS, canRecordAttendance(), recordableDates() (+13 more)

### Community 5 - "ci.yml"
Cohesion: 0.10
Nodes (20): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, check (+12 more)

### Community 6 - "schema.ts"
Cohesion: 0.07
Nodes (50): drizzle-orm, vitest, signUp(), account, session, timestamps, user, verification (+42 more)

### Community 7 - "3. Requisitos por área"
Cohesion: 0.05
Nodes (35): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 3. Projeto, 4. Manutenção das skills, AGENTS.md — jiu-jitsu, Mapeamento de nomes (skills do Superpowers), Next.js upgrade reminders, This is NOT the Next.js you know (+27 more)

### Community 8 - "getDb"
Cohesion: 0.09
Nodes (49): addExtraClass(), assertRecordable(), giveFeedback(), openClass(), recordAttendance(), removeFeedback(), requireOpenSession(), text() (+41 more)

### Community 9 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 14 - "aula/[id]/page.tsx"
Cohesion: 0.13
Nodes (25): ClassSessionPage(), AttendanceForm(), Option, FeedbackForm(), FeedbackItem(), feedbacks, describeExpiry(), FEEDBACK_KIND_LABELS (+17 more)

### Community 15 - "alunos/[id]/page.tsx"
Cohesion: 0.13
Nodes (25): InvitePage(), StudentPage(), NewStudentPage(), ActionForm(), ClassPlaceFields(), ExtraClassForm(), RankFields(), SlotForm() (+17 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, db:add-staff, db:generate, db:migrate, dev, format, format:check (+7 more)

### Community 18 - "session.ts"
Cohesion: 0.06
Nodes (45): nextConfig, lucide-react@^1.92.0, lucide-react, next, server-only, replyFeedback(), StudentHomePage(), rememberInvite() (+37 more)

### Community 19 - "eslint.config.mjs"
Cohesion: 0.17
Nodes (10): local, require, eslint@^10.15.0, @eslint/js@^10.0.1, globals@^17.14.0, typescript-eslint@^8.76.0, eslint, @eslint/js (+2 more)

### Community 20 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, drizzle-orm@^0.45.4, next@16.5.1, react@^19.3.1, react-dom@^19.3.1, server-only@^0.0.1, @vercel/analytics@^2.0.1, zod@^4.6.7 (+2 more)

### Community 21 - "server/progress.ts"
Cohesion: 0.11
Nodes (35): zod, adjustmentInput, done(), promote(), saveComments(), saveProgressAdjustment(), text(), toggleInjuryPause() (+27 more)

### Community 22 - "postgres"
Cohesion: 0.40
Nodes (4): postgres@^4.3.0, postgres, [rawEmail, name, role = 'teacher'], sql

### Community 23 - "alunos/page.tsx"
Cohesion: 0.21
Nodes (13): react, loadRows(), Row, StudentsPage(), Avatar(), initials(), photoUrl(), Props (+5 more)

### Community 24 - "better-auth"
Cohesion: 0.40
Nodes (4): better-auth@^1.7.30, better-auth, GET, POST

### Community 25 - "student-summary.tsx"
Cohesion: 0.15
Nodes (20): dragProgress(), AdjustableProgressBar(), save(), Props, Belt(), COLORS, ProgressBar(), ProgressFill() (+12 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `session.ts` to `package.json`, `professor/page.tsx`, `schema.ts`, `getDb`, `aula/[id]/page.tsx`, `alunos/[id]/page.tsx`, `dependencies`, `server/progress.ts`, `alunos/page.tsx`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `requireStaff()` connect `getDb` to `professor/page.tsx`, `3. Requisitos por área`, `aula/[id]/page.tsx`, `alunos/[id]/page.tsx`, `session.ts`, `server/progress.ts`, `alunos/page.tsx`, `student-summary.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10869565217391304 - nodes in this community are weakly interconnected._
- **Why does `3. Projeto` connect `3. Requisitos por área` to `getDb`, `alunos/[id]/page.tsx`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `agent-tooling.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07956989247311828 - nodes in this community are weakly interconnected._
- **Should `updates` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._