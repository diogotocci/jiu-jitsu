# Graph Report - jiu-jitsu  (2026-12-16)

## Corpus Check
- 129 files · ~44,802 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 615 nodes · 1664 edges · 25 communities (21 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cef0ed85`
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
- alunos/[id]/page.tsx
- entrar/page.tsx
- compilerOptions
- scripts
- next
- eslint.config.mjs
- dependencies
- server/progress.ts
- postgres
- alunos/page.tsx
- better-auth

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 59 edges
2. `requireStaff()` - 44 edges
3. `next` - 28 edges
4. `dateInTimeZone()` - 23 edges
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
- `replyFeedback()` --calls--> `replyToFeedback()`  [EXTRACTED]
  src/app/aluno/actions.ts → src/server/feedback.ts
- `StudentHomePage()` --calls--> `getDb()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/db/client.ts
- `StudentHomePage()` --calls--> `dateInTimeZone()`  [EXTRACTED]
  src/app/aluno/page.tsx → src/domain/dates.ts

## Import Cycles
- None detected.

## Communities (25 total, 4 thin omitted)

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
Cohesion: 0.11
Nodes (33): SchedulePage(), ClassesPage(), ClassTitle(), ActionForm(), ClassPlaceFields(), ExtraClassForm(), SlotForm(), callName() (+25 more)

### Community 5 - "ci.yml"
Cohesion: 0.10
Nodes (20): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, check (+12 more)

### Community 6 - "schema.ts"
Cohesion: 0.06
Nodes (65): drizzle-orm, vitest, zod, GET(), account, session, timestamps, user (+57 more)

### Community 7 - "3. Requisitos por área"
Cohesion: 0.05
Nodes (35): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 3. Projeto, 4. Manutenção das skills, AGENTS.md — jiu-jitsu, Mapeamento de nomes (skills do Superpowers), Next.js upgrade reminders, This is NOT the Next.js you know (+27 more)

### Community 8 - "getDb"
Cohesion: 0.07
Nodes (68): nextConfig, next, server-only, replyFeedback(), signUp(), InvitePage(), HomePage(), addExtraClass() (+60 more)

### Community 9 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 14 - "alunos/[id]/page.tsx"
Cohesion: 0.09
Nodes (45): StudentHomePage(), updatePhoto(), StudentPage(), ClassSessionPage(), Belt(), COLORS, FeedbackForm(), FeedbackItem() (+37 more)

### Community 15 - "entrar/page.tsx"
Cohesion: 0.42
Nodes (5): rememberInvite(), SignInPage(), GoogleSignIn(), signIn(), authClient

### Community 16 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 17 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, db:add-staff, db:generate, db:migrate, dev, format, format:check (+7 more)

### Community 18 - "next"
Cohesion: 0.12
Nodes (20): lucide-react@^1.92.0, lucide-react, body, condensed, metadata, RootLayout(), viewport, TeacherLayout() (+12 more)

### Community 19 - "eslint.config.mjs"
Cohesion: 0.17
Nodes (10): local, require, eslint@^10.15.0, @eslint/js@^10.0.1, globals@^17.14.0, typescript-eslint@^8.76.0, eslint, @eslint/js (+2 more)

### Community 20 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, drizzle-orm@^0.45.4, next@16.5.1, react-dom@^19.3.1, server-only@^0.0.1, @vercel/analytics@^2.0.1, zod@^4.6.7, react-dom (+1 more)

### Community 21 - "server/progress.ts"
Cohesion: 0.11
Nodes (25): attendances, promotions, BeltId, beltLabel(), BELTS, isBelt(), isPromotion(), MAX_DEGREE (+17 more)

### Community 22 - "postgres"
Cohesion: 0.40
Nodes (4): postgres@^4.3.0, postgres, [rawEmail, name, role = 'teacher'], sql

### Community 23 - "alunos/page.tsx"
Cohesion: 0.16
Nodes (15): react@^19.3.1, react, loadRows(), Row, StudentsPage(), AttendanceForm(), Option, Avatar() (+7 more)

### Community 24 - "better-auth"
Cohesion: 0.40
Nodes (4): better-auth@^1.7.30, better-auth, GET, POST

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `getDb` to `package.json`, `professor/page.tsx`, `alunos/[id]/page.tsx`, `entrar/page.tsx`, `next`, `dependencies`, `alunos/page.tsx`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `requireStaff()` connect `getDb` to `professor/page.tsx`, `3. Requisitos por área`, `alunos/[id]/page.tsx`, `next`, `alunos/page.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10869565217391304 - nodes in this community are weakly interconnected._
- **Why does `3. Projeto` connect `3. Requisitos por área` to `getDb`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `agent-tooling.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07956989247311828 - nodes in this community are weakly interconnected._
- **Should `updates` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._