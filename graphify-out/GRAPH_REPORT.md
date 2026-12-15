# Graph Report - jiu-jitsu  (2026-12-15)

## Corpus Check
- 97 files · ~29,638 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 500 nodes · 1200 edges · 23 communities (19 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `19efe3ef`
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
- session.ts
- .prettierrc.json
- Workflow: skills that apply automatically
- minimal-code.md
- VENDORED.md
- aula/[id]/page.tsx
- server/progress.ts
- compilerOptions
- scripts
- next
- eslint.config.mjs
- dependencies
- package.json
- postgres

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 43 edges
2. `requireTeacher()` - 31 edges
3. `next` - 20 edges
4. `dateInTimeZone()` - 20 edges
5. `Coding Standards` - 20 edges
6. `ActionForm()` - 18 edges
7. `ClassSessionPage()` - 17 edges
8. `3. Requisitos por área` - 17 edges
9. `StudentPage()` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `3. Projeto` --references--> `requireStaff()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `3. Projeto` --references--> `requireTeacher()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `StudentHomePage()` --calls--> `SignOut()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/components/sign-out.tsx
- `StudentHomePage()` --calls--> `getDb()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/db/client.ts
- `StudentHomePage()` --calls--> `dateInTimeZone()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/domain/dates.ts

## Import Cycles
- None detected.

## Communities (23 total, 4 thin omitted)

### Community 0 - "Coding Standards"
Cohesion: 0.10
Nodes (20): AI attribution, Coding Standards, Comments, Commits and branches, Completion quality, Configuration, Dependencies, Emojis (+12 more)

### Community 1 - "devDependencies"
Cohesion: 0.14
Nodes (14): devDependencies, drizzle-kit@^0.31.11, @electric-sql/pglite@^0.6.3, @types/node@^22.20.8, @types/react@^19.3.4, @types/react-dom@^19.3.0, typescript@~6.0.3, vitest@^5.1.2 (+6 more)

### Community 2 - "agent-tooling.test.mjs"
Cohesion: 0.09
Nodes (15): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+7 more)

### Community 3 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 4 - "professor/actions.ts"
Cohesion: 0.12
Nodes (36): addExtraClass(), assertRecordable(), giveFeedback(), openClass(), recordAttendance(), removeFeedback(), requireOpenSession(), text() (+28 more)

### Community 5 - "ci.yml"
Cohesion: 0.10
Nodes (20): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, check (+12 more)

### Community 6 - "schema.ts"
Cohesion: 0.10
Nodes (32): drizzle-orm, vitest, account, session, timestamps, user, verification, academies (+24 more)

### Community 7 - "3. Requisitos por área"
Cohesion: 0.05
Nodes (35): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 3. Projeto, 4. Manutenção das skills, AGENTS.md — jiu-jitsu, Mapeamento de nomes (skills do Superpowers), Next.js upgrade reminders, This is NOT the Next.js you know (+27 more)

### Community 8 - "session.ts"
Cohesion: 0.11
Nodes (29): server-only, GET, POST, parseStudentForm(), saveStudent(), toggleArchived(), NewStudentPage(), addMember() (+21 more)

### Community 9 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 14 - "aula/[id]/page.tsx"
Cohesion: 0.09
Nodes (43): StudentHomePage(), FormState, StudentPage(), ClassSessionPage(), ActionForm(), AttendanceForm(), Option, Belt() (+35 more)

### Community 15 - "server/progress.ts"
Cohesion: 0.10
Nodes (38): zod, adjustmentInput, done(), promote(), saveComments(), saveProgressAdjustment(), text(), loadRows() (+30 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, db:add-staff, db:generate, db:migrate, dev, format, format:check (+6 more)

### Community 18 - "next"
Cohesion: 0.11
Nodes (16): nextConfig, next, SignInPage(), body, condensed, metadata, viewport, HomePage() (+8 more)

### Community 19 - "eslint.config.mjs"
Cohesion: 0.17
Nodes (10): local, require, eslint@^10.15.0, @eslint/js@^10.0.1, globals@^17.14.0, typescript-eslint@^8.76.0, eslint, @eslint/js (+2 more)

### Community 20 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, better-auth@^1.7.30, drizzle-orm@^0.45.4, next@16.5.1, react@^19.3.1, react-dom@^19.3.1, server-only@^0.0.1, zod@^4.6.7 (+3 more)

### Community 21 - "package.json"
Cohesion: 0.20
Nodes (9): prettier@^3.10.1, engines, node, name, packageManager, private, type, version (+1 more)

### Community 22 - "postgres"
Cohesion: 0.40
Nodes (4): postgres@^4.3.0, postgres, [rawEmail, name, role = 'teacher'], sql

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `professor/actions.ts`, `session.ts`, `aula/[id]/page.tsx`, `server/progress.ts`, `dependencies`, `package.json`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `3. Projeto` connect `3. Requisitos por área` to `session.ts`, `professor/actions.ts`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `agent-tooling.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08620689655172414 - nodes in this community are weakly interconnected._
- **Should `updates` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `professor/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11563367252543941 - nodes in this community are weakly interconnected._