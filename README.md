# jiu-jitsu

Webapp da academia do professor Davi Caramalho, com versão do professor e versão do aluno. Requisitos em [docs/requisitos.md](docs/requisitos.md).

Instruções para agentes de IA e comandos do projeto: [AGENTS.md](AGENTS.md).

## O que o MVP faz

- **Professor:** cadastra alunos (com o e-mail que o aluno usa no Google), monta a grade semanal, dá presença em cada aula de hoje até 7 dias atrás, lança aula fora da grade e escreve feedback "Mandou bem" ou "Para melhorar".
- **Monitor:** dá presença e escreve feedback; não mexe em alunos nem na grade.
- **Aluno:** vê a faixa e o grau, as presenças no grau atual e no total, e os feedbacks dos últimos 7 dias, sem saber quem escreveu.
- **Responsável:** o mesmo e-mail pode estar em vários alunos (filhos); ele escolhe qual ver.
- O feedback some 7 dias depois de escrito, para todos, e é apagado do banco.

Login: só com Google, e só para e-mails cadastrados pelo professor. Quem não está cadastrado vê o aviso para pedir acesso. Aluno arquivado perde o acesso na hora.

## Colocar no ar (Vercel)

1. **Projeto na Vercel:** importar o repositório `diogotocci/jiu-jitsu` (framework Next.js, detectado sozinho).
2. **Banco:** na Vercel, Storage > Create Database > Neon (Postgres) e conectar ao projeto. Isso cria `DATABASE_URL`.
3. **Google:** no Google Cloud Console, APIs e serviços > Credenciais > Criar ID do cliente OAuth (aplicativo da Web).
   - Origem autorizada: `https://<seu-domínio>`.
   - URI de redirecionamento: `https://<seu-domínio>/api/auth/callback/google` (e `http://localhost:3000/api/auth/callback/google` para rodar local).
4. **Variáveis na Vercel** (Settings > Environment Variables): `BETTER_AUTH_SECRET` (gerar com `openssl rand -base64 32`), `BETTER_AUTH_URL` (`https://<seu-domínio>`), `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
5. **Criar as tabelas e o professor**, do seu computador, com o `DATABASE_URL` do Neon no `.env`:
   ```
   pnpm install
   pnpm db:migrate
   pnpm db:add-staff <email-do-davi> "Davi Caramalho" teacher
   ```
   Monitores: `pnpm db:add-staff <email> "<nome>" instructor`.
6. Fazer o deploy. Quando uma PR mudar `src/db/schema.ts`, rodar `pnpm db:migrate` de novo antes do deploy.

## Rodar local

Copiar `.env.example` para `.env`, apontar `DATABASE_URL` para um Postgres local ou para um branch de desenvolvimento do Neon, e rodar `pnpm db:migrate`, `pnpm db:add-staff ...` e `pnpm dev`.
