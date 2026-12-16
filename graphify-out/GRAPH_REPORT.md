# Graph Report - jiu-jitsu  (2026-12-16)

## Corpus Check
- 114 files · ~38,092 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 560 nodes · 1429 edges · 25 communities (21 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `083d3ade`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Coding Standards
- devDependencies
- agent-tooling.test.mjs
- updates
- professor/actions.ts
- ci.yml
- schema.ts
- 3. Requisitos por área
- requireStaff
- .prettierrc.json
- Workflow: skills that apply automatically
- minimal-code.md
- VENDORED.md
- alunos/[id]/page.tsx
- session.ts
- compilerOptions
- scripts
- next
- eslint.config.mjs
- dependencies
- server/progress.ts
- postgres
- alunos/page.tsx
- package.json

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 54 edges
2. `requireStaff()` - 43 edges
3. `next` - 26 edges
4. `dateInTimeZone()` - 22 edges
5. `ActionForm()` - 20 edges
6. `Coding Standards` - 20 edges
7. `vitest` - 17 edges
8. `StudentPage()` - 17 edges
9. `ClassSessionPage()` - 17 edges
10. `3. Requisitos por área` - 17 edges

## Surprising Connections (you probably didn't know these)
- `3. Projeto` --references--> `canEditHealth()`  [INFERRED]
  AGENTS.md → src/domain/roles.ts
- `3. Projeto` --references--> `requireStaff()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `replyFeedback()` --calls--> `getDb()`  [EXTRACTED]
  src/app/aluno/actions.ts → src/db/client.ts
- `StudentHomePage()` --calls--> `RankSummary()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/components/student-summary.tsx
- `StudentHomePage()` --calls--> `WeekFeedback()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/components/student-summary.tsx

## Import Cycles
- None detected.

## Communities (25 total, 4 thin omitted)

### Community 0 - "Coding Standards"
Cohesion: 0.10
Nodes (20): AI attribution, Coding Standards, Comments, Commits and branches, Completion quality, Configuration, Dependencies, Emojis (+12 more)

### Community 1 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, @electric-sql/pglite@^0.6.3, prettier@^3.10.1, @types/node@^22.20.8, @types/react-dom@^19.3.0, typescript@~6.0.3, vitest@^5.1.2, @electric-sql/pglite (+4 more)

### Community 2 - "agent-tooling.test.mjs"
Cohesion: 0.07
Nodes (17): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+9 more)

### Community 3 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 4 - "professor/actions.ts"
Cohesion: 0.10
Nodes (44): addExtraClass(), assertRecordable(), giveFeedback(), openClass(), recordAttendance(), removeFeedback(), requireOpenSession(), text() (+36 more)

### Community 5 - "ci.yml"
Cohesion: 0.10
Nodes (20): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, check (+12 more)

### Community 6 - "schema.ts"
Cohesion: 0.08
Nodes (42): drizzle-orm, vitest, zod, account, session, timestamps, user, verification (+34 more)

### Community 7 - "3. Requisitos por área"
Cohesion: 0.05
Nodes (34): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 4. Manutenção das skills, AGENTS.md — jiu-jitsu, Mapeamento de nomes (skills do Superpowers), Next.js upgrade reminders, This is NOT the Next.js you know, 1. Contexto (+26 more)

### Community 8 - "requireStaff"
Cohesion: 0.13
Nodes (26): 3. Projeto, approveRequest(), newInviteLink(), parseStudentForm(), rejectRequest(), saveStudent(), toggleArchived(), NewStudentPage() (+18 more)

### Community 9 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 14 - "alunos/[id]/page.tsx"
Cohesion: 0.08
Nodes (43): FormState, StudentPage(), ActionForm(), Belt(), COLORS, FeedbackForm(), FeedbackItem(), ProgressBar() (+35 more)

### Community 15 - "session.ts"
Cohesion: 0.09
Nodes (31): nextConfig, better-auth@^1.7.30, better-auth, lucide-react, next, server-only, replyFeedback(), StudentHomePage() (+23 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, db:add-staff, db:generate, db:migrate, dev, format, format:check (+7 more)

### Community 18 - "next"
Cohesion: 0.17
Nodes (14): body, condensed, metadata, RootLayout(), viewport, ICONS, ThemeToggle(), cycle() (+6 more)

### Community 19 - "eslint.config.mjs"
Cohesion: 0.17
Nodes (10): local, require, eslint@^10.15.0, @eslint/js@^10.0.1, globals@^17.14.0, typescript-eslint@^8.76.0, eslint, @eslint/js (+2 more)

### Community 20 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, drizzle-orm@^0.45.4, lucide-react@^1.92.0, next@16.5.1, react-dom@^19.3.1, server-only@^0.0.1, @vercel/analytics@^2.0.1, zod@^4.6.7 (+2 more)

### Community 21 - "server/progress.ts"
Cohesion: 0.12
Nodes (29): adjustmentInput, done(), promote(), saveComments(), saveProgressAdjustment(), text(), saveRules(), ADULT_BELTS (+21 more)

### Community 22 - "postgres"
Cohesion: 0.40
Nodes (4): postgres@^4.3.0, postgres, [rawEmail, name, role = 'teacher'], sql

### Community 23 - "alunos/page.tsx"
Cohesion: 0.26
Nodes (10): react@^19.3.1, react, loadRows(), Row, StudentsPage(), InviteLink(), PullToRefresh(), RefreshButton() (+2 more)

### Community 24 - "package.json"
Cohesion: 0.20
Nodes (9): @types/react@^19.3.4, engines, node, name, packageManager, private, type, version (+1 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `session.ts` to `professor/actions.ts`, `requireStaff`, `alunos/[id]/page.tsx`, `next`, `dependencies`, `server/progress.ts`, `alunos/page.tsx`, `package.json`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `requireStaff()` connect `requireStaff` to `professor/actions.ts`, `alunos/[id]/page.tsx`, `session.ts`, `server/progress.ts`, `alunos/page.tsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `agent-tooling.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07386363636363637 - nodes in this community are weakly interconnected._
- **Why does `3. Projeto` connect `requireStaff` to `3. Requisitos por área`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `updates` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `professor/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09800362976406533 - nodes in this community are weakly interconnected._