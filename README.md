# jiu-jitsu

Webapp da academia do professor Davi Caramalho, com versão do professor e versão do aluno. Requisitos em [docs/requisitos.md](docs/requisitos.md).

Instruções para agentes de IA e comandos do projeto: [AGENTS.md](AGENTS.md).

## O que o MVP faz

- **Professor:** cadastra alunos, monta a grade semanal, dá presença em cada aula de hoje até 7 dias atrás, lança aula fora da grade e escreve feedback "Mandou bem" ou "Para melhorar". Na ficha do aluno vê a faixa, as presenças no grau atual e no total, e os feedbacks dos últimos 7 dias.
- **Barra de progresso:** cada aluno tem uma barra até o próximo grau. A meta de cada grau é um quarto das aulas mínimas da faixa (branca 80, azul, roxa e marrom 200) ou 15 aulas por grau nos kids, tudo editável em Regras. A barra cai 1 aula a cada 2 semanas sem treinar. O professor pode dar bônus ou descontar aulas, travar a barra e registrar a graduação, que zera a barra e fica no histórico. A lista "Perto de graduar" ordena os alunos pelo progresso.
- **Comentários fixos:** pontos a melhorar, pontos positivos, sugestões de estudo e notas internas na ficha do aluno.
- **Monitor:** dá presença e escreve feedback; não mexe em alunos nem na grade.
- O feedback some 7 dias depois de escrito e é apagado do banco.
- O aluno ainda não entra no app. O e-mail dele é obrigatório no cadastro para quando entrar.

Login: e-mail e senha, só para professor e monitores. Não há cadastro pelo site: o primeiro professor é criado pelo script abaixo, e depois o professor cadastra monitores e outros professores na tela Equipe, com uma senha inicial. Cada um troca a própria senha em Minha conta; se alguém esquecer, o professor define uma nova na Equipe.

## Colocar no ar (Vercel)

1. **Projeto na Vercel:** importar o repositório `diogotocci/jiu-jitsu` (framework Next.js, detectado sozinho).
2. **Banco:** na Vercel, Storage > Create Database > Neon (Postgres) e conectar ao projeto. Isso cria `DATABASE_URL`.
3. **Variáveis na Vercel** (Settings > Environment Variables): `BETTER_AUTH_SECRET` (gerar com `openssl rand -base64 32`) e `BETTER_AUTH_URL` (`https://<seu-domínio>`).
4. **Criar as tabelas e o professor**, do seu computador, com o `DATABASE_URL` do Neon no `.env`:
   ```
   pnpm install
   pnpm db:migrate
   pnpm db:add-staff <email-do-davi> "Davi Caramalho" teacher
   ```
   O script pede a senha no terminal. Monitores: `pnpm db:add-staff <email> "<nome>" instructor`. Para trocar uma senha esquecida, rodar o mesmo comando de novo.
5. Fazer o deploy. Quando uma PR mudar `src/db/schema.ts`, rodar `pnpm db:migrate` de novo antes do deploy.

## Rodar local

Copiar `.env.example` para `.env`, apontar `DATABASE_URL` para um Postgres local ou para um branch de desenvolvimento do Neon, e rodar `pnpm db:migrate`, `pnpm db:add-staff ...` e `pnpm dev`.
