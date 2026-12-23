# jiu-jitsu

Webapp da academia do professor Davi Caramalho, com versão do professor e versão do aluno. Requisitos em [docs/requisitos.md](docs/requisitos.md).

Instruções para agentes de IA e comandos do projeto: [AGENTS.md](AGENTS.md).

## O que o MVP faz

- **Professor:** cadastra alunos, monta a grade semanal, dá presença em cada aula de hoje até 7 dias atrás, lança aula fora da grade e escreve feedback "Mandou bem" ou "Para melhorar". Na ficha do aluno vê a faixa, as presenças no grau atual e no total, e os feedbacks dos últimos 7 dias.
- **Barra de progresso:** cada aluno tem uma barra até o próximo grau. A meta de cada grau é um quarto das aulas mínimas da faixa (branca 80, azul, roxa e marrom 200) ou 15 aulas por grau nos kids, tudo editável em Regras. A barra cai 1 aula a cada 2 semanas sem treinar. O professor pode arrastar a barra com o dedo na ficha do aluno (vira bônus ou desconto em aulas; o aluno só vê), dar bônus ou descontar aulas, travar a barra e registrar a graduação, que zera a barra e fica no histórico. A lista "Perto de graduar" ordena os alunos pelo progresso.
- **Tela inicial do professor:** além das aulas do dia, mostra os pedidos de cadastro esperando aprovação, quem está perto de graduar (80% ou mais), os sumidos (uma semana ou mais sem treinar, com botão de WhatsApp e mensagem pronta) e os aniversários da semana.
- **Ficha completa:** peso, responsável, plano de saúde, início na academia e no jiu-jitsu, academia anterior, objetivo e treinos por semana. Foto do aluno (a equipe ou o próprio aluno envia; aparece na presença e na lista).
- **Pausa por lesão:** congela a barra e tira o aluno da lista de sumidos; ao encerrar, a contagem de inatividade recomeça do dia da volta.
- **Local e professor da aula:** cada aula da grade ou fora dela pode ter local (por exemplo, Energizer ou Santa Teresa) e professor.
- **Comentários fixos:** pontos a melhorar, pontos positivos, sugestões de estudo e notas internas na ficha do aluno.
- **Monitor:** pode fazer tudo o que o professor faz, menos editar os dados de saúde do aluno (vê, mas não edita).
- O feedback some 7 dias depois de escrito e é apagado do banco.
- **Aluno:** entra com o Google e vê a faixa, a barra de progresso, as presenças no grau atual, os feedbacks dos últimos 7 dias, que pode responder (a resposta aparece para o professor e some junto com o feedback), e os comentários fixos (sem as notas internas). O responsável que usa o mesmo e-mail para vários filhos escolhe o filho no topo.

Login: só com o Google, para todos. Entra quem tem o e-mail cadastrado pelo professor, como aluno (ficha do aluno) ou como equipe (tela Equipe). O aluno também pode se cadastrar pelo link de convite (Alunos > Pedidos): entra com o Google, preenche os dados e espera o professor aprovar. Quem entra com outro e-mail vê "Conta não encontrada. Fale com o professor". Contas antigas de e-mail e senha são ligadas sozinhas ao Google no primeiro acesso com o mesmo e-mail, sem perder nada.

## Colocar no ar (Vercel)

1. **Projeto na Vercel:** importar o repositório `diogotocci/jiu-jitsu` (framework Next.js, detectado sozinho).
2. **Banco:** na Vercel, Storage > Create Database > Neon (Postgres) e conectar ao projeto. Isso cria `DATABASE_URL`.
3. **Login com Google:** no Google Cloud Console, criar um ID do cliente OAuth do tipo Aplicativo da Web, com a origem `https://<seu-domínio>` e o URI de redirecionamento `https://<seu-domínio>/api/auth/callback/google` (e `http://localhost:3000/api/auth/callback/google` para rodar local). Publicar a tela de consentimento em produção para qualquer conta Google entrar.
4. **Variáveis na Vercel** (Settings > Environment Variables): `BETTER_AUTH_SECRET` (gerar com `openssl rand -base64 32`), `BETTER_AUTH_URL` (`https://<seu-domínio>`), `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET`.
5. **Criar as tabelas e o professor**, do seu computador, com o `DATABASE_URL` do Neon no `.env`:
   ```
   pnpm install
   pnpm db:migrate
   pnpm db:add-staff <email-do-davi> "Davi Caramalho" teacher
   ```
   Use o e-mail do Google de cada um. Monitores: `pnpm db:add-staff <email> "<nome>" instructor`, ou pela tela Equipe. A função `admin` tem os mesmos poderes do professor e só muda o nome exibido.
6. Fazer o deploy. Daí em diante, cada deploy de produção roda as migrations sozinho antes do build (`scripts/vercel-build.mjs`); os deploys de preview não mexem no banco.

## Rodar local

Copiar `.env.example` para `.env`, apontar `DATABASE_URL` para um Postgres local ou para um branch de desenvolvimento do Neon, e rodar `pnpm db:migrate`, `pnpm db:add-staff ...` e `pnpm dev`.
