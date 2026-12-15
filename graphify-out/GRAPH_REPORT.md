# Graph Report - jiu-jitsu  (2026-12-15)

## Corpus Check
- 105 files · ~33,078 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 527 nodes · 1276 edges · 24 communities (20 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6cda0afe`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Coding Standards
- package.json
- agent-tooling.test.mjs
- updates
- alunos/[id]/page.tsx
- ci.yml
- schema.ts
- 3. Requisitos por área
- requireTeacher
- .prettierrc.json
- Workflow: skills that apply automatically
- minimal-code.md
- VENDORED.md
- alunos/[id]/page.tsx
- [id]/actions.ts
- compilerOptions
- scripts
- next
- eslint.config.mjs
- dependencies
- students.ts
- postgres
- package.json

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 45 edges
2. `requireStaff()` - 40 edges
3. `next` - 23 edges
4. `ActionForm()` - 20 edges
5. `dateInTimeZone()` - 20 edges
6. `Coding Standards` - 20 edges
7. `StudentPage()` - 17 edges
8. `ClassSessionPage()` - 17 edges
9. `3. Requisitos por área` - 17 edges
10. `vitest` - 16 edges

## Surprising Connections (you probably didn't know these)
- `3. Projeto` --references--> `canEditHealth()`  [INFERRED]
  AGENTS.md → src/domain/roles.ts
- `3. Projeto` --references--> `requireStaff()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `replyFeedback()` --calls--> `getDb()`  [EXTRACTED]
  src/app/aluno/actions.ts → src/db/client.ts
- `replyFeedback()` --calls--> `getViewer`  [EXTRACTED]
  src/app/aluno/actions.ts → src/server/session.ts
- `StudentHomePage()` --calls--> `Topbar()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/components/topbar.tsx

## Import Cycles
- None detected.

## Communities (24 total, 4 thin omitted)

### Community 0 - "Coding Standards"
Cohesion: 0.10
Nodes (20): AI attribution, Coding Standards, Comments, Commits and branches, Completion quality, Configuration, Dependencies, Emojis (+12 more)

### Community 1 - "package.json"
Cohesion: 0.14
Nodes (14): devDependencies, @electric-sql/pglite@^0.6.3, prettier@^3.10.1, @types/node@^22.20.8, @types/react@^19.3.4, @types/react-dom@^19.3.0, typescript@~6.0.3, vitest@^5.1.2 (+6 more)

### Community 2 - "agent-tooling.test.mjs"
Cohesion: 0.09
Nodes (15): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+7 more)

### Community 3 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 4 - "alunos/[id]/page.tsx"
Cohesion: 0.12
Nodes (33): StudentHomePage(), StudentPage(), NewStudentPage(), loadRows(), Row, StudentsPage(), ClassesPage(), ActionForm() (+25 more)

### Community 5 - "ci.yml"
Cohesion: 0.10
Nodes (20): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, check (+12 more)

### Community 6 - "schema.ts"
Cohesion: 0.11
Nodes (27): drizzle-orm@^0.45.4, drizzle-orm, vitest, account, session, timestamps, verification, academies (+19 more)

### Community 7 - "3. Requisitos por área"
Cohesion: 0.05
Nodes (35): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 3. Projeto, 4. Manutenção das skills, AGENTS.md — jiu-jitsu, Mapeamento de nomes (skills do Superpowers), Next.js upgrade reminders, This is NOT the Next.js you know (+27 more)

### Community 8 - "requireTeacher"
Cohesion: 0.09
Nodes (39): server-only, GET, POST, addMember(), removeMember(), TeamPage(), addSlot(), removeSlot() (+31 more)

### Community 9 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 14 - "alunos/[id]/page.tsx"
Cohesion: 0.08
Nodes (45): react, replyFeedback(), addExtraClass(), assertRecordable(), FormState, giveFeedback(), openClass(), recordAttendance() (+37 more)

### Community 15 - "[id]/actions.ts"
Cohesion: 0.11
Nodes (31): zod, adjustmentInput, done(), promote(), saveComments(), saveProgressAdjustment(), text(), BeltId (+23 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, db:add-staff, db:generate, db:migrate, dev, format, format:check (+6 more)

### Community 18 - "next"
Cohesion: 0.08
Nodes (29): nextConfig, lucide-react@^1.92.0, lucide-react, next, SignInPage(), body, condensed, metadata (+21 more)

### Community 19 - "eslint.config.mjs"
Cohesion: 0.17
Nodes (10): local, require, eslint@^10.15.0, @eslint/js@^10.0.1, globals@^17.14.0, typescript-eslint@^8.76.0, eslint, @eslint/js (+2 more)

### Community 20 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, better-auth@^1.7.30, next@16.5.1, react@^19.3.1, react-dom@^19.3.1, server-only@^0.0.1, @vercel/analytics@^2.0.1, zod@^4.6.7 (+3 more)

### Community 21 - "students.ts"
Cohesion: 0.26
Nodes (11): parseStudentForm(), saveStudent(), toggleArchived(), createStudent(), isoDate, optionalText, setStudentArchived(), studentInput (+3 more)

### Community 22 - "postgres"
Cohesion: 0.40
Nodes (4): postgres@^4.3.0, postgres, [rawEmail, name, role = 'teacher'], sql

### Community 23 - "package.json"
Cohesion: 0.20
Nodes (9): drizzle-kit@^0.31.11, engines, node, name, packageManager, private, type, version (+1 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `alunos/[id]/page.tsx`, `requireTeacher`, `alunos/[id]/page.tsx`, `[id]/actions.ts`, `dependencies`, `students.ts`, `package.json`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `requireStaff()` connect `requireTeacher` to `alunos/[id]/page.tsx`, `3. Requisitos por área`, `alunos/[id]/page.tsx`, `[id]/actions.ts`, `next`, `students.ts`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `3. Projeto` connect `3. Requisitos por área` to `requireTeacher`, `alunos/[id]/page.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `agent-tooling.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08620689655172414 - nodes in this community are weakly interconnected._
- **Should `updates` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._