# Graph Report - jiu-jitsu  (2026-12-10)

## Corpus Check
- 17 files · ~10,709 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 161 nodes · 164 edges · 15 communities (11 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f6e7ce89`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Coding Standards
- package.json
- session-start.mjs
- updates
- agent-tooling.test.mjs
- ci.yml
- steps
- Requisitos do app
- scripts
- .prettierrc.json
- Workflow: skills that apply automatically
- minimal-code.md
- VENDORED.md
- 3. Requisitos por área

## God Nodes (most connected - your core abstractions)
1. `Coding Standards` - 20 edges
2. `3. Requisitos por área` - 17 edges
3. `updates` - 8 edges
4. `scripts` - 7 edges
5. `Requisitos do app` - 6 edges
6. `steps` - 5 edges
7. `AGENTS.md — jiu-jitsu` - 5 edges
8. `check` - 4 edges
9. `eslint` - 4 edges
10. `frontMatterOf()` - 3 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (15 total, 4 thin omitted)

### Community 0 - "Coding Standards"
Cohesion: 0.10
Nodes (20): AI attribution, Coding Standards, Comments, Commits and branches, Completion quality, Configuration, Dependencies, Emojis (+12 more)

### Community 1 - "package.json"
Cohesion: 0.12
Nodes (18): local, require, devDependencies, eslint@^10.15.0, @eslint/js@^10.0.1, globals@^17.14.0, prettier@^3.10.1, engines (+10 more)

### Community 2 - "session-start.mjs"
Cohesion: 0.16
Nodes (12): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+4 more)

### Community 3 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 4 - "agent-tooling.test.mjs"
Cohesion: 0.18
Nodes (3): hook, repoRoot, sync

### Community 5 - "ci.yml"
Cohesion: 0.17
Nodes (11): concurrency, cancel-in-progress, group, jobs, name, on, pull_request, push (+3 more)

### Community 6 - "steps"
Cohesion: 0.22
Nodes (9): runs-on, steps, timeout-minutes, check, name, run, uses, with (+1 more)

### Community 7 - "Requisitos do app"
Cohesion: 0.13
Nodes (12): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 3. Projeto, 4. Manutenção das skills, AGENTS.md — jiu-jitsu, Mapeamento de nomes (skills do Superpowers), 1. Contexto, 2. Objetivos (+4 more)

### Community 8 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, format, format:check, lint, lint:fix, sync-skills, test

### Community 9 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 14 - "3. Requisitos por área"
Cohesion: 0.12
Nodes (17): 3.10 Telas iniciais [12.1, 13.1, 20.4], 3.11 Outras funções do aluno, 3.12 Relatórios e exportação [13.2, 13.4, 13.5], 3.13 Notificações [14.1 a 14.4], 3.14 Mural de avisos e eventos [12.8, 17.1, 17.3, 17.4], 3.15 Fora do escopo, 3.16 Requisitos não funcionais, 3.1 Perfis e permissões [3.1 a 3.7, 9.7] (+9 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `eslint` connect `package.json` to `agent-tooling.test.mjs`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `3. Requisitos por área` connect `3. Requisitos por área` to `Requisitos do app`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.12380952380952381 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `updates` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `Requisitos do app` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._