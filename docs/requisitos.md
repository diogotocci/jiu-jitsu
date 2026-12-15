# Requisitos do app

Versão 2 do documento, de 14/12/2026. Fontes: respostas do professor Davi Caramalho (Equipe Soul Fighters) ao questionário de levantamento, guardadas em [respostas-professor/2026-12-10-davi-caramalho.txt](respostas-professor/2026-12-10-davi-caramalho.txt), e as respostas dele às perguntas P1 a P10, de 14/12/2026 ([respostas-professor/2026-12-14-perguntas-em-aberto.md](respostas-professor/2026-12-14-perguntas-em-aberto.md)). As referências entre colchetes, como [6.9], apontam para a pergunta do questionário.

Status: escopo da V1 (seção 4) **confirmado pelo Diogo** em 10/12/2026, com a barra de progresso. As perguntas que bloqueavam a V1 foram respondidas em 14/12/2026 (seção 5), menos dois detalhes de permissão (P8b e P9b).

## 1. Contexto

- Professor faixa preta, 7 anos dando aula, 2 instrutores faixa azul [1.2, 1.4]. Filiação CBJJ/IBJJF [1.5].
- Locais onde dá aula: academia na Tijuca (Energizer Sports, perto da Praça Saens Peña) e Colégio Santa Teresa de Jesus. A equipe tem mais 3 academias (Tijuca/Uruguai, Barra, Recreio) [1.1, 5.1].
- 50 alunos hoje (cerca de 30 kids de 4 a 12 anos), meta de 80 em 1 ano e 150 em 3 anos [1.3, 15.1].
- Hoje o controle é todo de memória; nunca usou app de academia [1.7, 1.8].
- Modalidades: gi, no-gi, kids, iniciantes, defesa pessoal, particular [1.6].
- Internet boa na academia; uso no celular principalmente, mas em todos os aparelhos e momentos [13.3, 19.1, 19.3].
- Data desejada para começar a usar: início do ano [21.4].

## 2. Objetivos

- **Professor:** acompanhar a evolução de cada aluno com dados objetivos: frequência, o que precisa trabalhar e quanto falta para a avaliação [2.1, 2.3].
- **Aluno:** saber exatamente como está nos treinos, com feedback objetivo do que está acertando ou errando e uma barra de progresso [2.2].
- **Sucesso em 6 meses:** alunos usando porque acham legal, não por obrigação, e o professor com dados de cada aluno [2.3].
- **Negócio:** reter e atrair alunos, profissionalizar a gestão. No futuro, vender para outras academias [2.4, 2.5].
- **Regra inegociável:** os dados de cada aluno são particulares. Nenhum aluno vê informação de outro aluno [2.6, 12.9, 18.3].

## 3. Requisitos por área

Cada item traz a fase proposta: **V1**, **V2** ou **Futuro**. A justificativa das fases está na seção 4.

### 3.1 Perfis e permissões [3.1 a 3.7, 9.7]

| Perfil | Pode | Fase |
|---|---|---|
| Professor (Davi) | Tudo. Único que gradua (grau e faixa), altera dados de jiu-jitsu, ajusta a barra e configura regras. | V1 |
| Monitor / instrutor | Dar presença e escrever qualquer feedback por aula [P8]. | V1 |
| Outro professor (Bernardo Belfort) | Usa o app para as aulas dele na Energizer [P9]. Permissões a definir (P9b). | V1 |
| Aluno adulto | Ver os próprios dados, responder feedback, editar dados pessoais. | V1 |
| Responsável | Usa o app no lugar da criança; um login pode ter vários filhos. | V1 |

- Login com Google (decisão do Diogo em 15/12/2026; antes era e-mail e senha [3.5]). Sem cadastro público: quem entra é cadastrado pelo professor.
- O professor cadastra o aluno com e-mail obrigatório (para crianças, o do responsável), e o aluno entra com o Google desse e-mail. Quem entra com e-mail não cadastrado vê "Conta não encontrada. Fale com o professor". Isso substitui o "aluno se cadastra e o professor aprova" [3.4]. Professor e monitores também entram com o Google; as contas criadas antes com senha são ligadas pelo e-mail no primeiro acesso (decisão do Diogo em 15/12/2026).
- Um aluno que também é monitor usa outro perfil (outra conta) para a função de monitor [3.3].
- Só alunos do professor entram no app; não há visitantes [3.9].

### 3.2 Cadastro do aluno [4.1 a 4.7, 3.8, 18.2]

- Dados: nome, apelido, foto, data de nascimento, telefone/WhatsApp, peso, contato de emergência, responsável (menores), saúde/lesões, plano de saúde e onde levar em emergência, início na academia, início no jiu-jitsu, academia anterior, objetivo do aluno, quantas vezes treina por semana. **V1** (todos os campos simples; foto pode ser V1 se a stack facilitar, já que a presença é feita "vendo a foto").
- Aluno que chega graduado: lança faixa e grau atuais com a observação "veio de outra academia" [4.2]. Sem histórico anterior; a barra é ajustada à mão [4.3]. **V1**
- Aluno edita dados pessoais; dados de jiu-jitsu só o professor [4.4]. **V1**
- Informações de saúde (lesões, restrições, plano de saúde, emergência): o aluno **pode ver** as próprias [P10, que substitui 4.5]. **V1**
- Peso e categoria de competição [4.6]. **V1** (campos simples).
- Grupos/etiquetas visíveis só ao professor, para contar alunos ativos por grupo [4.7]. **V2**
- Aluno que sai fica arquivado numa aba de inativos, mantendo o histórico [3.8]. **V1**
- Aluno pode pedir exclusão dos dados; nesse caso tudo é apagado e não se tem mais acesso [18.2]. **V1** (mesmo que manual no início, por ser obrigação da LGPD).

### 3.3 Aulas e calendário [5.1 a 5.9, 17.4]

- Calendário com todas as aulas; cada presença pertence a uma aula [5.4]. O professor cadastra a grade recorrente (dia, horário, tipo, local, professor/instrutor). **V1**, porque a presença depende dele.
- O aluno pode treinar em qualquer horário; não há matrícula em turma fixa [5.2]. Não há limite de aulas por plano [5.3].
- Várias aulas no mesmo dia contam uma presença cada [5.5].
- Particular, seminário, open mat e eventos internos contam presença igual aula normal [5.8, 5.9, 17.4]. **V1** (são aulas avulsas no calendário).
- Conteúdo da aula da semana, visível aos alunos [5.6]. **V2**
- Cancelar aula, feriado e mudança de horário pelo app [5.7]. **V2** (na V1 o professor só remove ou edita a aula, sem aviso).
- Aluno vê a grade e confirma que vai à aula [12.7]. **V2**

### 3.4 Presença [6.1 a 6.10]

- O professor (ou monitor) marca a presença no fim da aula, numa lista com as fotos dos alunos [6.1, 6.2]. **V1**
- Pode lançar presença atrasada até 7 dias depois da aula [6.3, P1]. **V1** (leitura nossa: a resposta da P1 fala do feedback; aplicamos o mesmo prazo à presença para ter uma regra só).
- Atraso ou saída no meio contam sempre; falta não é registrada, só presença [6.5, 6.6].
- O aluno não contesta presença pelo app; fala pelo WhatsApp [6.4].
- Contagens: presenças na graduação atual (informação principal) e, em aba separada, presenças totais [6.9]. O aluno vê só totais, não a lista de datas [6.10]. **V1**
- Estatísticas para o professor: presenças no mês, média por semana, sequência (streak), comparação com o mês anterior [6.7]. **V2**
- Alerta de aluno sumido após 1 semana sem treinar [6.8, 13.1]. **V1** como lista "Alunos sumidos" na tela inicial; notificação push na **V2**.

### 3.5 Feedback por aula [7.1 a 7.12, 15.3]

- Feedback opcional, só quando houver algo a dizer [7.1]. Texto livre, com frases prontas no futuro [7.2, 7.3]. Sem nota por aula [7.4]. **V1**
- Feedback positivo ou negativo, com diferença visual (por exemplo verde "mandou bem" e laranja "melhorar") [7.5]. **V1**
- Professor e monitores escrevem; o aluno **não sabe quem escreveu** [7.8]. **V1**
- O feedback **some 7 dias depois do dia em que foi escrito**, para o aluno e para o professor, e não fica histórico [7.6, 7.7, P1]. **V1**
- O aluno pode responder com texto [7.9]. **V1** (a resposta some junto).
- Um feedback pode ser promovido a comentário fixo com um toque [7.11]. **V1**
- O aluno é notificado de feedback novo [7.10]. **V2** (na V1 aparece em destaque ao abrir o app).
- Kids: o feedback vai para o responsável, escrito [15.3].
- Notas internas: aba no perfil do aluno que só professores veem [7.12]. **V1**
- Só o professor e o aluno que recebeu veem o feedback [18.3].

### 3.6 Comentários fixos [8.1 a 8.8]

Abas no perfil do aluno, cada uma com texto corrido escrito pelo professor [8.1, 8.2]:

- **Pontos a melhorar.** **V1**
- **Pontos positivos** [8.4]. **V1**
- **Sugestões de estudo** (vídeos e técnicas) [8.8]. **V1** como texto com links.

Regras:

- Um ponto a melhorar pode ser uma barreira: enquanto estiver pendente, o professor pode travar a barra de progresso [8.7, 10.2]. **V1**
- Não há histórico do que foi superado [8.3].
- Lembrete ao professor quando um aluno passa 1 mês sem atualização dos comentários fixos [8.6]. **V2**

### 3.7 Faixas, graus e graduação [9.1 a 9.12]

- Faixas adultas: branca, azul, roxa, marrom, preta. Faixas kids: branca, cinza com branco, cinza, cinza com preto, amarela com branco, amarela, amarela com preto, laranja com branco, laranja, laranja com preto, verde com branco, verde, verde com preto [9.1]. **V1**
- 4 graus por faixa, igual para todas [9.2]. **V1**
- Idades mínimas e transição kids para adulto seguem a tabela IBJJF [9.3]. **V1** como aviso ao professor, sem bloquear.
- Não há tempo mínimo em faixa ou grau [9.4]. Número mínimo de aulas por faixa adulta: branca para azul 80, azul para roxa 200, roxa para marrom 200, marrom para preta 200. Grau não tem mínimo próprio. Kids graduam faixa uma vez por ano [9.5]. Tudo editável pelo professor, nada travado [9.5, 10.10]. **V1**
- Só o professor dá grau e faixa. Graus a qualquer momento, faixas em evento [9.7, 9.8].
- Histórico de graduações: data de cada grau e faixa e quem graduou [9.9]. **V1**
- Sem regressão de grau ou faixa [9.12].
- Ao graduar, o aluno recebe: notificação de parabéns e medalha no app (**V2**), certificado digital e imagem para o Instagram (**Futuro**) [9.10].
- Graus coloridos para kids, que podem regredir [9.2, 9.12]. **Futuro** (o professor ainda vai definir).
- Pesos na decisão de graduar: presença 50%, dedicação/comprometimento 30% (competição entra aqui), técnica 20% [9.6, 9.11]. São só o critério do professor ao decidir e ao ajustar a barra; o app não calcula com eles [P4].

### 3.8 Barra de progresso [10.1 a 10.12]

- Uma barra, apontando para o **próximo grau** [10.1]. **V1**
- Meta de aulas do grau = mínimo de aulas da faixa dividido por 4. Exemplo: azul para roxa exige 200 aulas, então cada grau da azul pede cerca de 50 aulas; com 25 presenças no grau a barra mostra 50% [10.2]. Para a branca: 80 / 4 = 20 aulas por grau.
- A barra sobe com as presenças e o professor ajusta: dar bônus, travar e definir o valor na mão [10.3, 10.4]. **V1**
- A barra pode cair: a cada 2 semanas seguidas sem treinar, o aluno perde o equivalente a **1 aula** (e perde de novo a cada 2 semanas a mais sem treinar); o professor também pode diminuir na mão [10.7, P2]. **V1**
- Em 100%, o aluno fica "apto para avaliação" e o professor decide. O aluno vê a mensagem de que está apto e que o professor vai marcar a avaliação com ele [10.5, 10.6]. **V1**
- O aluno vê só a porcentagem, nunca "faltam 12 aulas" [10.8].
- Regras configuráveis pelo professor [10.10]. **V1**
- Kids usam a mesma lógica [10.11], com meta de cerca de **15 aulas por grau**, configurável [P3].
- Ponto a melhorar como barreira: o professor trava a barra enquanto o ponto estiver pendente e, quando o aluno superar, destrava e reescreve o ponto [8.7, P6].
- A contagem principal de presenças do aluno é a do **grau atual**, como a barra [6.9, P7].
- Tela do professor com todos os alunos ordenados por progresso (quem está perto de graduar) [10.12]. **V1**

### 3.9 Avaliação [11.1 a 11.7]

- A avaliação acontece fora do app (observação no treino, prova técnica ou opinião de outros professores), dentro da própria aula [11.1, 11.3, 11.7].
- O professor registra uma nota que só ele vê; o aluno não reprova, mas pode ter que refazer em 1 mês [11.4, 11.5]. **V2** (na V1, o professor usa as notas internas).
- Espaço para o currículo de técnicas por grau e faixa, que o professor ainda está escrevendo [11.2]. **Futuro**
- Sem taxa nem pagamento [11.6].

### 3.10 Telas iniciais [12.1, 13.1, 20.4]

Referência visual: Instagram, com as informações principais na tela inicial e as outras opções numa barra inferior [20.4]. Sensação séria e moderna; tema segue o celular [20.3, 20.5].

**Aluno**, em ordem de importância [12.1]:

1. Barra de progresso (com a faixa desenhada e os graus [12.2]). **V1**
2. Mural de avisos. **V2**
3. Pontos a melhorar. **V1**
4. Grade de aulas. **V2**
5. Presenças na graduação atual. **V1**

Mais o feedback da semana em destaque (**V1**).

**Professor**, em ordem de importância [13.1]:

1. Atalho para a lista de alunos. **V1**
2. Aulas do dia para dar presença. **V1**
3. Alunos perto de graduar. **V1**
4. Alunos sumidos. **V1**

### 3.11 Outras funções do aluno

- Gamificação individual com medalhas por conquista, sem ranking nem comparação entre alunos [12.4]. **V2**
- Sem metas pessoais [12.5].
- Diário de treino próprio [12.6]. **V2**

### 3.12 Relatórios e exportação [13.2, 13.4, 13.5]

- Relatórios: frequência por aluno, frequência por turma/horário, alunos que pararam, quem está apto a graduar. **V2** (a lista de aptos já existe na V1).
- Filtros de alunos: tempo de academia, frequência, idade, faixa. **V1** só faixa e busca por nome; o resto **V2**.
- Exportar planilha (backup) e PDF (relatório para aluno ou outro professor). **V2**

### 3.13 Notificações [14.1 a 14.4]

- Aluno: novo feedback, perto da avaliação, lembrete de aula, faz tempo que não treina, avisos da academia.
- Professor: aluno atingiu 100%, aluno sumido, aniversário, novo cadastro para aprovar, resumo semanal.
- Só entre 6h e 22h.
- Comunicação direta continua no WhatsApp; o app não tem chat [14.3].
- Fase: **V2**. Na V1 as mesmas informações aparecem nas telas iniciais. Observação técnica: num webapp, notificação push no iPhone só funciona se o app for instalado na tela inicial (PWA); isso pesa na escolha da stack.

### 3.14 Mural de avisos e eventos [12.8, 17.1, 17.3, 17.4]

- Mural com eventos, feriados e campeonatos. **V2**
- Campeonatos entram como evento no mural; sem inscrição pelo app.
- Eventos internos (seminário, graduação, confraternização) aparecem no mural e contam presença como aula.

### 3.15 Fora do escopo

- Mensalidade e pagamentos [16.1].
- Chat [14.3].
- Checklist de avaliação técnica no app [11.3].
- Controle de limite de aulas por plano [5.3].
- Termos de autorização dos pais [15.4].
- Inscrição em campeonatos [17.3].
- Lista de colegas: o aluno não vê outros alunos [12.3, 12.9, P5].

### 3.16 Requisitos não funcionais

- **Privacidade e LGPD:** o professor é o dono dos dados [18.1]. Cada aluno vê só os próprios dados; saúde e notas internas só professores; exclusão total a pedido. Autorização checada no servidor em toda leitura e escrita.
- **Celular primeiro**, funcionando também em tablet e computador [13.3].
- **Escala:** até 150 alunos em 3 anos [1.3]; volume pequeno.
- **Pronto para várias academias:** o app é só da academia do Davi no início, mas a ideia é vender no futuro [2.5]. A modelagem de dados já deve separar os dados por academia, sem construir nada de multi-academia agora.
- **Piloto:** testar primeiro com alunos próximos do professor [19.4].
- Identidade visual: logo oficial em definição (pasta de logos do projeto) [20.1]. Nome do app ainda não definido [20.2].

## 4. Proposta de escopo da V1

O professor escolheu, para uma primeira versão de 3 funções, **presença, feedback por aula e comentário fixo** [21.1]. Na ordem de importância, a **barra de progresso** vem logo em seguida, antes do comentário fixo [21.2], e é o primeiro item da tela do aluno [12.1] e o valor principal para ele [2.2]. Avisos, relatórios, grade de aulas e mural podem ficar para a V2 [21.3].

Proposta: a V1 tem as três funções escolhidas **mais a barra de progresso**, e o mínimo que elas exigem para funcionar.

**V1**

1. Login, cadastro do aluno com aprovação, responsável com vários filhos, perfis professor/monitor/aluno.
2. Ficha do aluno (dados, saúde visível ao próprio aluno, faixa e grau atuais, arquivamento).
3. Grade recorrente e aulas avulsas, que existem para a presença funcionar (sem visão para o aluno).
4. Presença por aula, com lista de fotos, retroativa até 7 dias depois da aula.
5. Feedback por aula (positivo/negativo, anônimo para o aluno, some 7 dias depois de escrito, resposta do aluno, promover a comentário fixo).
6. Comentários fixos (pontos a melhorar, pontos positivos, sugestões) e notas internas.
7. Faixas, graus, regras configuráveis e histórico de graduação.
8. Barra de progresso para o próximo grau, com ajustes do professor e status "apto para avaliação".
9. Telas iniciais do professor (alunos, aulas do dia, perto de graduar, sumidos) e do aluno (barra, feedback da semana, pontos a melhorar, presenças).

**V2:** mural de avisos e eventos, grade para o aluno com confirmação, conteúdo da aula, cancelamentos, notificações push, relatórios e estatísticas, exportação, grupos/etiquetas, filtros completos, gamificação e medalhas, diário do aluno, nota de avaliação, lembrete de comentários fixos.

**Futuro:** graus coloridos kids, currículo de técnicas, certificado e imagem para Instagram, frases prontas de feedback, várias academias.

**Prazo:** começar "no início do ano" deixa poucas semanas. Sugestão: piloto da V1 com poucos alunos próximos e, depois dos ajustes, liberar para todos.

## 5. Perguntas em aberto

Respondidas pelo professor em 14/12/2026 (já aplicadas acima):

| # | Pergunta | Resposta |
|---|---|---|
| P1 | Quando o feedback some? | 7 dias depois do dia em que foi escrito. |
| P2 | Quanto a barra cai por ausência? | 1 aula a cada 2 semanas seguidas sem treinar, repetindo enquanto continuar sem treinar. |
| P3 | Meta de aulas por grau para kids? | Cerca de 15 aulas por grau. |
| P4 | Onde entram os pesos 50/30/20? | Só no critério do professor ao ajustar. |
| P5 | Lista de colegas? | Melhor não ter lista. |
| P6 | Ponto a melhorar como barreira? | Quando o aluno superar, o professor reescreve o ponto. |
| P7 | Presenças "na graduação"? | No grau atual. |
| P8 | O que o monitor pode escrever? | Qualquer feedback. |
| P9 | Aulas do professor Bernardo? | Entram no app, e ele usaria o app. |
| P10 | Dados de saúde? | O aluno pode ver as próprias informações de saúde. |

Ainda em aberto (detalhes que sobraram das respostas; não travam o início da V1):

- **P8b.** O monitor pode ver as notas internas e as informações de saúde dos alunos? Proposta: saúde sim (segurança no treino), notas internas não.
- **P9b.** O que o Bernardo pode fazer no app? Proposta: as mesmas permissões do monitor (presença e feedback nas aulas dele); só o Davi gradua e ajusta a barra.
- **P10b.** Quem preenche e edita os dados de saúde? Proposta: o aluno informa no cadastro e pode editar; o professor também edita.
- **P1b.** A presença retroativa segue o mesmo prazo de 7 dias depois da aula? Proposta: sim (aplicada acima).

Podem esperar (não bloqueiam a V1):

- P11. Frases prontas de feedback [7.3].
- P12. Limite de pontos fixos por aluno [8.5] (proposta: sem limite).
- P13. Meta diferente por aluno conforme vezes por semana [10.9] (proposta: não na V1; o professor usa o ajuste manual).
- P14. Inadimplente continua usando o app [16.2]; planos e cobrança [16.3]; venda de produtos [16.4].
- P15. Cartel de lutas e medalhas no perfil [17.2].
- P16. Fotos de alunos e de aulas: precisam de autorização [18.4]? A foto do aluno é usada na lista de presença.
- P17. Nome do app [20.2].
- P18. Algo mais que o professor ache importante [21.5].
- P19. Graus coloridos kids: quando e como [9.2].
