# Graph Report - jiu-jitsu  (2026-12-14)

## Corpus Check
- 75 files · ~15,360 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 397 nodes · 867 edges · 21 communities (17 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f6e7ce89`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Coding Standards
- package.json
- agent-tooling.test.mjs
- updates
- professor/actions.ts
- ci.yml
- schema.ts
- AGENTS.md — jiu-jitsu
- scripts
- .prettierrc.json
- Workflow: skills that apply automatically
- minimal-code.md
- VENDORED.md
- aula/[id]/page.tsx
- students.ts
- compilerOptions
- schedule.ts
- entrar/page.tsx
- app/layout.tsx
- auth-schema.ts

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 31 edges
2. `Coding Standards` - 20 edges
3. `next` - 17 edges
4. `ClassSessionPage()` - 17 edges
5. `requireTeacher()` - 17 edges
6. `compilerOptions` - 16 edges
7. `scripts` - 14 edges
8. `requireStaff()` - 14 edges
9. `drizzle-orm` - 12 edges
10. `vitest` - 11 edges

## Surprising Connections (you probably didn't know these)
- `3. Projeto` --references--> `requireStaff()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `3. Projeto` --references--> `requireTeacher()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `StudentHomePage()` --calls--> `SignOut()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/components/sign-out.tsx
- `StudentHomePage()` --calls--> `StudentSummary()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/components/student-summary.tsx
- `StudentHomePage()` --calls--> `getDb()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/db/client.ts

## Import Cycles
- None detected.

## Communities (21 total, 4 thin omitted)

### Community 0 - "Coding Standards"
Cohesion: 0.10
Nodes (20): AI attribution, Coding Standards, Comments, Commits and branches, Completion quality, Configuration, Dependencies, Emojis (+12 more)

### Community 1 - "package.json"
Cohesion: 0.05
Nodes (48): local, require, dependencies, better-auth@^1.7.30, drizzle-orm@^0.45.4, next@16.5.1, postgres@^4.3.0, react@^19.3.1 (+40 more)

### Community 2 - "agent-tooling.test.mjs"
Cohesion: 0.09
Nodes (15): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+7 more)

### Community 3 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 4 - "professor/actions.ts"
Cohesion: 0.10
Nodes (40): nextConfig, better-auth, next, server-only, GET, POST, HomePage(), addExtraClass() (+32 more)

### Community 5 - "ci.yml"
Cohesion: 0.10
Nodes (20): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, check (+12 more)

### Community 6 - "schema.ts"
Cohesion: 0.15
Nodes (22): drizzle-orm, vitest, StudentHomePage(), StudentPage(), academies, attendances, classSessions, feedbacks (+14 more)

### Community 7 - "AGENTS.md — jiu-jitsu"
Cohesion: 0.14
Nodes (12): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 3. Projeto, 4. Manutenção das skills, AGENTS.md — jiu-jitsu, Mapeamento de nomes (skills do Superpowers), Next.js upgrade reminders, This is NOT the Next.js you know (+4 more)

### Community 8 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, db:add-staff, db:generate, db:migrate, dev, format, format:check (+6 more)

### Community 9 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 14 - "aula/[id]/page.tsx"
Cohesion: 0.13
Nodes (25): FormState, StudentsPage(), ClassSessionPage(), AttendanceForm(), Option, Belt(), COLORS, FeedbackForm() (+17 more)

### Community 15 - "students.ts"
Cohesion: 0.14
Nodes (19): parseStudentForm(), saveStudent(), toggleArchived(), NewStudentPage(), StudentForm(), StudentFormValues, BeltId, beltLabel() (+11 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "schedule.ts"
Cohesion: 0.24
Nodes (14): addSlot(), removeSlot(), SchedulePage(), SlotForm(), classSlots, WEEKDAY_NAMES, ClassOnDate, createSlot() (+6 more)

### Community 18 - "entrar/page.tsx"
Cohesion: 0.26
Nodes (6): SignInPage(), TeacherLayout(), GoogleSignIn(), NavBar(), SignOut(), authClient

### Community 19 - "app/layout.tsx"
Cohesion: 0.29
Nodes (4): body, condensed, metadata, viewport

### Community 20 - "auth-schema.ts"
Cohesion: 0.33
Nodes (5): account, session, timestamps, user, verification

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `professor/actions.ts` to `package.json`, `schema.ts`, `aula/[id]/page.tsx`, `students.ts`, `schedule.ts`, `entrar/page.tsx`, `app/layout.tsx`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `eslint` connect `package.json` to `agent-tooling.test.mjs`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05203619909502263 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema.ts` to `package.json`, `professor/actions.ts`, `students.ts`, `schedule.ts`, `auth-schema.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `agent-tooling.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08620689655172414 - nodes in this community are weakly interconnected._
- **Should `updates` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._