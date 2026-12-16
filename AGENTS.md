# AGENTS.md — jiu-jitsu

Webapp para uma academia de jiu-jitsu, com duas versões: **professor** (cadastra alunos, registra presença e feedback, acompanha avaliações) e **aluno** (vê presenças, comentários e o progresso até a próxima graduação). Os requisitos levantados com o professor estão em `docs/requisitos.md` (respostas brutas em `docs/respostas-professor/`); o MVP (cadastro de alunos, grade, presença e feedback) está em `src/`.

Este arquivo é lido automaticamente por Claude Code (via `CLAUDE.md`), Codex, Cursor, Gemini CLI, Copilot e outros agentes. **As regras daqui têm precedência sobre as skills.**

## 1. Regras sempre ativas e skills — use sem esperar o usuário pedir

**Antes de qualquer tarefa, leia e siga todas as regras de `.agents/rules/*.md` com `trigger: always_on`** (o Claude Code recebe esse conteúdo automaticamente pelo hook de início de sessão `.agents/hooks/session-start.mjs`; outros agentes devem lê-las):

- `workflow.md` — qual skill usar em cada situação (brainstorming, TDD, debugging, verificação, revisão…), sem o usuário invocar;
- `coding-standards.md` — padrões de código (inglês no código, UI em português, sem atribuição de IA, sem emojis em saída técnica, testes, lint, commits, versionamento);
- `minimal-code.md` — escrever o mínimo de código: reusar antes de criar;
- `graphify.md` — quando consultar o grafo do projeto e quando atualizá-lo.

As skills ficam em `.agents/skills/<nome>/SKILL.md` (fonte da verdade) e são espelhadas em `.claude/skills/` para o Claude Code. Se houver ~1% de chance de uma skill se aplicar, **leia o SKILL.md e siga-o**, anunciando "Usando <skill> para <objetivo>". Skills de processo vêm primeiro; skills de implementação depois.

### Mapeamento de nomes (skills do Superpowers)
- `superpowers:<nome>` = `.agents/skills/<nome>`.
- `superpowers:using-git-worktrees` → não usado; trabalhe na pasta do projeto, numa branch da tarefa.
- `superpowers:finishing-a-development-branch` → não instalada; siga a seção 2 (commit, push e PR; o merge é do Diogo).

## 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge

- Cada tarefa começa do `main` atualizado, numa branch própria (`feature/`, `fix/`, `refactor/`, `chore/`, `test/`, `docs/` + nome curto em kebab-case). Pequenos ajustes da mesma tarefa continuam na mesma branch.
- Antes de começar: `git status`; nunca descarte, faça stash ou commit de mudanças que não são da tarefa (`git reset --hard`, `git clean`, `git checkout -- .` são proibidos sem pedido explícito).
- O agente faz `git commit` (Conventional Commits, em inglês), `git push` da branch da tarefa e abre o PR para o `main`.
- O agente **nunca** faz merge de PR, nunca faz push direto no `main` e nunca usa `--force`.
- Commits e PRs nunca levam atribuição de IA (sem `Co-authored-by` de ferramenta, link de sessão ou rodapé "Generated with").
- Último commit de cada PR: bump de versão SemVer (`chore(release): x.y.z`), ver `coding-standards.md`.

## 3. Projeto
- Repositório: `https://github.com/diogotocci/jiu-jitsu` · branch padrão: `main`.
- Stack: Next.js (App Router, TypeScript) na Vercel; Postgres (Neon pela Vercel) com Drizzle ORM; login com Google (Better Auth). Node 22+ e pnpm.
- Estrutura: `src/domain/` regras puras (datas, faixas, prazos de presença e feedback); `src/server/` acesso ao banco, uma função por operação, sempre filtrando por academia; `src/app/` telas e server actions (toda action checa o perfil com `requireStaff`; toda a equipe tem os mesmos poderes, menos dados de saúde, que só professor e admin editam: `canEditHealth`); `src/db/schema.ts` tabelas; `drizzle/` migrations geradas.
- Login: só com Google, para equipe e alunos; não existe cadastro público. O hook `databaseHooks.user.create.before` (`src/lib/create-auth.ts`) só cria conta para e-mails em `staff.email` ou em `students.email` de aluno ativo, ou para quem chega pelo link de convite (`/convite/<código>`, cookie `invite_code`, `src/server/invites.ts`); os demais caem em "Conta não encontrada". O cadastro pelo convite cria o aluno com `pendingSince` até a equipe aprovar. Contas antigas com o mesmo e-mail são ligadas ao Google (`accountLinking`). A cada requisição `getViewer` (`src/server/session.ts`) resolve o e-mail da sessão: equipe primeiro, depois aluno (um responsável pode ter vários filhos). Quem é da equipe e também aluno com o mesmo e-mail continua na equipe e alterna para `/aluno` pelo botão do topo. O primeiro professor é criado por `pnpm db:add-staff`; os demais na tela Equipe. Aluno vê só `/aluno`, sem notas internas.
- Comandos:
  - `pnpm install` — instalar dependências;
  - `pnpm dev` — rodar local (precisa de `.env`, ver `.env.example`);
  - `pnpm test` — testes das ferramentas (`node --test`, em `tests/`) e do app (Vitest, `src/**/*.test.ts`, banco em memória com PGlite);
  - `pnpm lint` — Prettier + ESLint (regras locais em `eslint-rules/`); `pnpm lint:fix` corrige;
  - `pnpm typecheck` e `pnpm build`;
  - `pnpm db:generate` — gerar migration depois de mudar `src/db/schema.ts`; `pnpm db:migrate` — aplicar no banco do `DATABASE_URL` (na Vercel, o deploy de produção já roda isso pelo script `vercel-build`);
  - `pnpm db:add-staff <email> "<nome>" [teacher|admin|instructor]` — cadastrar professor, admin (mesmos poderes do professor, só muda o nome) ou monitor pelo e-mail do Google; rodar de novo troca o nome e a função;
  - `graphify update .` — atualizar o grafo (instalar com `uv tool install graphifyy==0.9.120`); `graphify query "<pergunta>"` para descoberta. Ver `.agents/rules/graphify.md`.
- Segurança de dependências: o Dependabot abre PR só para correções de vulnerabilidade; o CI (`.github/workflows/ci.yml`) roda lint, typecheck e testes em toda PR.
- Privacidade: nunca usar dados reais de alunos em testes, fixtures, prints ou logs.
- Idioma: conversas, specs, planos, backlog e este arquivo em português; código, comentários, testes, scripts, mensagens técnicas, commits e PRs em inglês (Conventional Commits). Texto do app (UI) em português, sem travessão. Detalhes em `.agents/rules/coding-standards.md`.

## 4. Manutenção das skills
- Instaladas pelo CLI e rastreadas em `skills-lock.json`.
- Atualizar: `npx skills update` e depois `node scripts/sync-skills.mjs`.
- Adicionar: `npx skills add <owner/repo> -s <skill> -a universal --copy -y` e depois `node scripts/sync-skills.mjs`; acrescente a skill na tabela de `.agents/rules/workflow.md`.
- Remover: apague `.agents/skills/<nome>`, tire do `skills-lock.json` e rode `node scripts/sync-skills.mjs`.
- Skills que o CLI não instala (copiadas na mão, com referências trazidas para dentro da pasta): registrar origem, commit e licença em `.agents/VENDORED.md`.
- Candidatas agora que a stack é Next.js: `vercel-labs/agent-skills` → `react-best-practices` e `composition-patterns`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
