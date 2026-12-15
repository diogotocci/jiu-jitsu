# Graph Report - jiu-jitsu  (2026-12-15)

## Corpus Check
- 101 files · ~30,048 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 518 nodes · 1245 edges · 26 communities (22 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b758827f`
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
- staff.ts
- .prettierrc.json
- Workflow: skills that apply automatically
- minimal-code.md
- VENDORED.md
- alunos/[id]/page.tsx
- server/progress.ts
- compilerOptions
- scripts
- next
- eslint.config.mjs
- dependencies
- package.json
- postgres
- domain/feedback.ts
- alunos/actions.ts
- auth.ts

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 43 edges
2. `requireTeacher()` - 31 edges
3. `next` - 21 edges
4. `dateInTimeZone()` - 20 edges
5. `Coding Standards` - 20 edges
6. `ActionForm()` - 18 edges
7. `ClassSessionPage()` - 17 edges
8. `3. Requisitos por área` - 17 edges
9. `vitest` - 16 edges
10. `StudentPage()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `3. Projeto` --references--> `requireStaff()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `3. Projeto` --references--> `requireTeacher()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `StudentHomePage()` --calls--> `Topbar()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/components/topbar.tsx
- `StudentHomePage()` --calls--> `getDb()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/db/client.ts
- `StudentHomePage()` --calls--> `dateInTimeZone()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/domain/dates.ts

## Import Cycles
- None detected.

## Communities (26 total, 4 thin omitted)

### Community 0 - "Coding Standards"
Cohesion: 0.10
Nodes (20): AI attribution, Coding Standards, Comments, Commits and branches, Completion quality, Configuration, Dependencies, Emojis (+12 more)

### Community 1 - "devDependencies"
Cohesion: 0.14
Nodes (14): devDependencies, drizzle-kit@^0.31.11, @electric-sql/pglite@^0.6.3, prettier@^3.10.1, @types/node@^22.20.8, @types/react@^19.3.4, typescript@~6.0.3, vitest@^5.1.2 (+6 more)

### Community 2 - "agent-tooling.test.mjs"
Cohesion: 0.09
Nodes (15): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+7 more)

### Community 3 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 4 - "professor/actions.ts"
Cohesion: 0.08
Nodes (52): addExtraClass(), assertRecordable(), giveFeedback(), openClass(), recordAttendance(), removeFeedback(), requireOpenSession(), text() (+44 more)

### Community 5 - "ci.yml"
Cohesion: 0.10
Nodes (20): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, check (+12 more)

### Community 6 - "schema.ts"
Cohesion: 0.14
Nodes (24): drizzle-orm, vitest, academies, attendances, classSessions, feedbacks, staff, students (+16 more)

### Community 7 - "3. Requisitos por área"
Cohesion: 0.05
Nodes (35): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 3. Projeto, 4. Manutenção das skills, AGENTS.md — jiu-jitsu, Mapeamento de nomes (skills do Superpowers), Next.js upgrade reminders, This is NOT the Next.js you know (+27 more)

### Community 8 - "staff.ts"
Cohesion: 0.13
Nodes (19): addMember(), removeMember(), TeamPage(), ActionForm(), account, session, timestamps, user (+11 more)

### Community 9 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 14 - "alunos/[id]/page.tsx"
Cohesion: 0.11
Nodes (33): StudentHomePage(), StudentPage(), NewStudentPage(), Belt(), COLORS, ProgressBar(), RankFields(), StudentForm() (+25 more)

### Community 15 - "server/progress.ts"
Cohesion: 0.11
Nodes (31): zod, FormState, adjustmentInput, done(), promote(), saveComments(), saveProgressAdjustment(), text() (+23 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, db:add-staff, db:generate, db:migrate, dev, format, format:check (+6 more)

### Community 18 - "next"
Cohesion: 0.08
Nodes (31): nextConfig, lucide-react@^1.92.0, lucide-react, next, react, SignInPage(), body, condensed (+23 more)

### Community 19 - "eslint.config.mjs"
Cohesion: 0.17
Nodes (10): local, require, eslint@^10.15.0, @eslint/js@^10.0.1, globals@^17.14.0, typescript-eslint@^8.76.0, eslint, @eslint/js (+2 more)

### Community 20 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, drizzle-orm@^0.45.4, next@16.5.1, react@^19.3.1, react-dom@^19.3.1, server-only@^0.0.1, zod@^4.6.7, react-dom (+1 more)

### Community 21 - "package.json"
Cohesion: 0.20
Nodes (9): @types/react-dom@^19.3.0, engines, node, name, packageManager, private, type, version (+1 more)

### Community 22 - "postgres"
Cohesion: 0.40
Nodes (4): postgres@^4.3.0, postgres, [rawEmail, name, role = 'teacher'], sql

### Community 23 - "domain/feedback.ts"
Cohesion: 0.28
Nodes (9): describeExpiry(), FEEDBACK_KIND_LABELS, FEEDBACK_KINDS, FEEDBACK_LIFETIME_DAYS, feedbackCutoff(), feedbackDaysLeft(), FeedbackKind, isFeedbackVisible() (+1 more)

### Community 24 - "alunos/actions.ts"
Cohesion: 0.39
Nodes (7): parseStudentForm(), saveStudent(), toggleArchived(), createStudent(), setStudentArchived(), studentInput, updateStudent()

### Community 25 - "auth.ts"
Cohesion: 0.33
Nodes (5): better-auth@^1.7.30, better-auth, GET, POST, auth

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `professor/actions.ts`, `staff.ts`, `alunos/[id]/page.tsx`, `server/progress.ts`, `dependencies`, `package.json`, `alunos/actions.ts`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `3. Projeto` connect `3. Requisitos por área` to `professor/actions.ts`, `server/progress.ts`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `agent-tooling.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08620689655172414 - nodes in this community are weakly interconnected._
- **Should `updates` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `professor/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08439897698209718 - nodes in this community are weakly interconnected._