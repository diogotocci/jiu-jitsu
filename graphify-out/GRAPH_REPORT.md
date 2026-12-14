# Graph Report - jiu-jitsu  (2026-12-14)

## Corpus Check
- 77 files · ~22,754 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 422 nodes · 892 edges · 21 communities (17 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bd44b141`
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
- eslint.config.mjs
- compilerOptions
- getDb
- alunos/[id]/page.tsx
- dependencies
- postgres

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 31 edges
2. `Coding Standards` - 20 edges
3. `next` - 17 edges
4. `ClassSessionPage()` - 17 edges
5. `requireTeacher()` - 17 edges
6. `3. Requisitos por área` - 17 edges
7. `compilerOptions` - 16 edges
8. `scripts` - 14 edges
9. `requireStaff()` - 14 edges
10. `drizzle-orm` - 12 edges

## Surprising Connections (you probably didn't know these)
- `3. Projeto` --references--> `requireStaff()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `3. Projeto` --references--> `requireTeacher()`  [INFERRED]
  AGENTS.md → src/server/session.ts
- `StudentHomePage()` --calls--> `getDb()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/db/client.ts
- `HomePage()` --calls--> `getViewer`  [EXTRACTED]
  src/app/page.tsx → src/server/session.ts
- `parseStudentForm()` --calls--> `text()`  [EXTRACTED]
  src/app/professor/alunos/actions.ts → src/app/professor/actions.ts

## Import Cycles
- None detected.

## Communities (21 total, 4 thin omitted)

### Community 0 - "Coding Standards"
Cohesion: 0.10
Nodes (20): AI attribution, Coding Standards, Comments, Commits and branches, Completion quality, Configuration, Dependencies, Emojis (+12 more)

### Community 1 - "package.json"
Cohesion: 0.11
Nodes (22): devDependencies, drizzle-kit@^0.31.11, @electric-sql/pglite@^0.6.3, prettier@^3.10.1, @types/node@^22.20.8, @types/react@^19.3.4, @types/react-dom@^19.3.0, typescript@~6.0.3 (+14 more)

### Community 2 - "agent-tooling.test.mjs"
Cohesion: 0.09
Nodes (15): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+7 more)

### Community 3 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 4 - "professor/actions.ts"
Cohesion: 0.12
Nodes (34): addExtraClass(), assertRecordable(), giveFeedback(), openClass(), recordAttendance(), removeFeedback(), requireOpenSession(), text() (+26 more)

### Community 5 - "ci.yml"
Cohesion: 0.10
Nodes (20): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, check (+12 more)

### Community 6 - "schema.ts"
Cohesion: 0.11
Nodes (26): vitest@^5.1.2, drizzle-orm, vitest, zod, account, session, timestamps, user (+18 more)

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
Cohesion: 0.10
Nodes (31): react, FormState, NewStudentPage(), ClassSessionPage(), AttendanceForm(), Option, Belt(), COLORS (+23 more)

### Community 15 - "eslint.config.mjs"
Cohesion: 0.17
Nodes (10): local, require, eslint@^10.15.0, @eslint/js@^10.0.1, globals@^17.14.0, typescript-eslint@^8.76.0, eslint, @eslint/js (+2 more)

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "getDb"
Cohesion: 0.14
Nodes (26): better-auth@^1.7.30, better-auth, server-only, GET, POST, parseStudentForm(), saveStudent(), toggleArchived() (+18 more)

### Community 18 - "alunos/[id]/page.tsx"
Cohesion: 0.11
Nodes (22): nextConfig, next, StudentHomePage(), SignInPage(), body, condensed, metadata, viewport (+14 more)

### Community 19 - "dependencies"
Cohesion: 0.25
Nodes (8): dependencies, drizzle-orm@^0.45.4, next@16.5.1, react@^19.3.1, react-dom@^19.3.1, server-only@^0.0.1, zod@^4.6.7, react-dom

### Community 20 - "postgres"
Cohesion: 0.40
Nodes (4): postgres@^4.3.0, postgres, [email, name, role = 'teacher', academyName = 'Davi Caramalho Jiu-Jitsu'], sql

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `alunos/[id]/page.tsx` to `package.json`, `professor/actions.ts`, `aula/[id]/page.tsx`, `getDb`, `dependencies`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `3. Projeto` connect `3. Requisitos por área` to `getDb`, `professor/actions.ts`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.11462450592885376 - nodes in this community are weakly interconnected._
- **Should `agent-tooling.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08620689655172414 - nodes in this community are weakly interconnected._
- **Should `updates` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `professor/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1184939091915836 - nodes in this community are weakly interconnected._