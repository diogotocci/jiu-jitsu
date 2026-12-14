# Graph Report - jiu-jitsu  (2026-12-14)

## Corpus Check
- 76 files · ~22,636 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 417 nodes · 862 edges · 19 communities (15 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c18c6d1d`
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
- aula/[id]/page.tsx
- alunos/actions.ts
- compilerOptions
- schedule.ts
- session.ts

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 29 edges
2. `Coding Standards` - 20 edges
3. `ClassSessionPage()` - 17 edges
4. `requireTeacher()` - 17 edges
5. `3. Requisitos por área` - 17 edges
6. `compilerOptions` - 16 edges
7. `next` - 16 edges
8. `requireStaff()` - 14 edges
9. `scripts` - 14 edges
10. `drizzle-orm` - 12 edges

## Surprising Connections (you probably didn't know these)
- `3. Projeto` --references--> `requireTeacher()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `3. Projeto` --references--> `requireStaff()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `NewStudentPage()` --calls--> `dateInTimeZone()`  [EXTRACTED]
  src/app/professor/alunos/novo/page.tsx → src/domain/dates.ts
- `NewStudentPage()` --calls--> `requireTeacher()`  [EXTRACTED]
  src/app/professor/alunos/novo/page.tsx → src/server/session.ts
- `ClassSessionPage()` --calls--> `FeedbackItem()`  [EXTRACTED]
  src/app/professor/aula/[id]/page.tsx → src/components/feedback-item.tsx

## Import Cycles
- None detected.

## Communities (19 total, 4 thin omitted)

### Community 0 - "Coding Standards"
Cohesion: 0.10
Nodes (20): AI attribution, Coding Standards, Comments, Commits and branches, Completion quality, Configuration, Dependencies, Emojis (+12 more)

### Community 1 - "package.json"
Cohesion: 0.07
Nodes (35): local, require, react-dom@^19.3.1, devDependencies, drizzle-kit@^0.31.11, @electric-sql/pglite@^0.6.3, eslint@^10.15.0, @eslint/js@^10.0.1 (+27 more)

### Community 2 - "agent-tooling.test.mjs"
Cohesion: 0.09
Nodes (15): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+7 more)

### Community 3 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 4 - "professor/actions.ts"
Cohesion: 0.12
Nodes (38): react, addExtraClass(), assertRecordable(), FormState, giveFeedback(), openClass(), recordAttendance(), removeFeedback() (+30 more)

### Community 5 - "ci.yml"
Cohesion: 0.10
Nodes (20): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, check (+12 more)

### Community 6 - "schema.ts"
Cohesion: 0.11
Nodes (26): zod@^4.6.7, drizzle-orm, vitest, zod, account, session, timestamps, user (+18 more)

### Community 7 - "3. Requisitos por área"
Cohesion: 0.05
Nodes (35): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 3. Projeto, 4. Manutenção das skills, AGENTS.md — jiu-jitsu, Mapeamento de nomes (skills do Superpowers), Next.js upgrade reminders, This is NOT the Next.js you know (+27 more)

### Community 8 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, db:add-staff, db:generate, db:migrate, dev, format, format:check (+6 more)

### Community 9 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 14 - "aula/[id]/page.tsx"
Cohesion: 0.15
Nodes (20): Belt(), COLORS, FeedbackItem(), StudentFormValues, Feedback, StudentSummary(), BeltId, beltLabel() (+12 more)

### Community 15 - "alunos/actions.ts"
Cohesion: 0.29
Nodes (9): parseStudentForm(), saveStudent(), toggleArchived(), NewStudentPage(), StudentForm(), createStudent(), setStudentArchived(), studentInput (+1 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "schedule.ts"
Cohesion: 0.18
Nodes (18): addSlot(), removeSlot(), SchedulePage(), SlotForm(), ACADEMY_TIME_ZONE, WEEKDAY_NAMES, weekdayOf(), ClassOnDate (+10 more)

### Community 18 - "session.ts"
Cohesion: 0.06
Nodes (35): nextConfig, dependencies, better-auth@^1.7.30, drizzle-orm@^0.45.4, next@16.5.1, postgres@^4.3.0, react@^19.3.1, server-only@^0.0.1 (+27 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `session.ts` to `package.json`, `professor/actions.ts`, `schedule.ts`, `alunos/actions.ts`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `3. Projeto` connect `3. Requisitos por área` to `schedule.ts`, `professor/actions.ts`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07254623044096728 - nodes in this community are weakly interconnected._
- **Should `agent-tooling.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08620689655172414 - nodes in this community are weakly interconnected._
- **Should `updates` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `professor/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1196808510638298 - nodes in this community are weakly interconnected._