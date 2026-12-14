# Graph Report - jiu-jitsu  (2026-12-14)

## Corpus Check
- 89 files · ~28,377 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 478 nodes · 1078 edges · 20 communities (16 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f86feeb9`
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
- 3. Requisitos por área
- scripts
- .prettierrc.json
- Workflow: skills that apply automatically
- minimal-code.md
- VENDORED.md
- student-summary.tsx
- alunos/actions.ts
- compilerOptions
- alunos/[id]/page.tsx
- session.ts
- belts.ts

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 36 edges
2. `requireTeacher()` - 25 edges
3. `Coding Standards` - 20 edges
4. `next` - 19 edges
5. `dateInTimeZone()` - 18 edges
6. `ClassSessionPage()` - 17 edges
7. `3. Requisitos por área` - 17 edges
8. `StudentPage()` - 16 edges
9. `compilerOptions` - 16 edges
10. `scripts` - 14 edges

## Surprising Connections (you probably didn't know these)
- `3. Projeto` --references--> `requireStaff()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `3. Projeto` --references--> `requireTeacher()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `HomePage()` --calls--> `getStaffMember`  [EXTRACTED]
  src/app/page.tsx → src/server/session.ts
- `ExtraClassForm()` --indirect_call--> `addExtraClass()`  [INFERRED]
  src/components/extra-class-form.tsx → src/app/professor/actions.ts
- `recordAttendance()` --calls--> `saveAttendance()`  [EXTRACTED]
  src/app/professor/actions.ts → src/server/attendance.ts

## Import Cycles
- None detected.

## Communities (20 total, 4 thin omitted)

### Community 0 - "Coding Standards"
Cohesion: 0.10
Nodes (20): AI attribution, Coding Standards, Comments, Commits and branches, Completion quality, Configuration, Dependencies, Emojis (+12 more)

### Community 1 - "package.json"
Cohesion: 0.08
Nodes (34): local, require, react-dom@^19.3.1, devDependencies, drizzle-kit@^0.31.11, @electric-sql/pglite@^0.6.3, eslint@^10.15.0, @eslint/js@^10.0.1 (+26 more)

### Community 2 - "agent-tooling.test.mjs"
Cohesion: 0.09
Nodes (15): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+7 more)

### Community 3 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 4 - "professor/actions.ts"
Cohesion: 0.10
Nodes (46): addExtraClass(), assertRecordable(), giveFeedback(), openClass(), recordAttendance(), removeFeedback(), requireOpenSession(), text() (+38 more)

### Community 5 - "ci.yml"
Cohesion: 0.10
Nodes (20): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, check (+12 more)

### Community 6 - "schema.ts"
Cohesion: 0.11
Nodes (30): vitest@^5.1.2, drizzle-orm, vitest, zod, account, session, timestamps, user (+22 more)

### Community 7 - "3. Requisitos por área"
Cohesion: 0.05
Nodes (35): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 3. Projeto, 4. Manutenção das skills, AGENTS.md — jiu-jitsu, Mapeamento de nomes (skills do Superpowers), Next.js upgrade reminders, This is NOT the Next.js you know (+27 more)

### Community 8 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, db:add-staff, db:generate, db:migrate, dev, format, format:check (+6 more)

### Community 9 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 14 - "student-summary.tsx"
Cohesion: 0.20
Nodes (13): FeedbackItem(), ProgressBar(), Feedback, WeekFeedback(), describeExpiry(), FEEDBACK_KIND_LABELS, FEEDBACK_KINDS, FEEDBACK_LIFETIME_DAYS (+5 more)

### Community 15 - "alunos/actions.ts"
Cohesion: 0.29
Nodes (10): parseStudentForm(), saveStudent(), toggleArchived(), createStudent(), isoDate, optionalText, setStudentArchived(), studentInput (+2 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "alunos/[id]/page.tsx"
Cohesion: 0.11
Nodes (33): FormState, adjustmentInput, done(), promote(), saveComments(), saveProgressAdjustment(), text(), StudentPage() (+25 more)

### Community 18 - "session.ts"
Cohesion: 0.06
Nodes (34): nextConfig, dependencies, better-auth@^1.7.30, drizzle-orm@^0.45.4, next@16.5.1, postgres@^4.3.0, react@^19.3.1, server-only@^0.0.1 (+26 more)

### Community 19 - "belts.ts"
Cohesion: 0.12
Nodes (25): loadRows(), Row, StudentsPage(), Belt(), COLORS, RankSummary(), BeltId, beltLabel() (+17 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `session.ts` to `package.json`, `professor/actions.ts`, `alunos/actions.ts`, `alunos/[id]/page.tsx`, `belts.ts`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `3. Projeto` connect `3. Requisitos por área` to `alunos/[id]/page.tsx`, `professor/actions.ts`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07507507507507508 - nodes in this community are weakly interconnected._
- **Should `agent-tooling.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08620689655172414 - nodes in this community are weakly interconnected._
- **Should `updates` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `professor/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09890710382513661 - nodes in this community are weakly interconnected._