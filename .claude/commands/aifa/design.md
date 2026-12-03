---
description: Desenho das telas - desenha as telas do plano num artifact de Design do Claude, manda o link e, aprovado, traz para o projeto
argument-hint: "(nada: ele pergunta o que precisa)"
---
O que eu mandei:

$ARGUMENTS

Primeiro veja o que é isso.

## A. Se é um desenho pronto (um link do claude.ai, um comando ou texto de handoff para o Claude Code, ou o caminho de um ZIP)

1. Abra esse desenho e guarde as telas na pasta `design/` deste projeto (uma por tela, sem mudar nada). Se for um comando de handoff, siga o que ele manda para buscar o desenho.
2. Escreva o `DESIGN.md` a partir do que está nas telas: cores (com os códigos), fonte, espaçamentos, a estrutura no computador e no celular, e cada tela com o que aparece nela. No topo: de onde veio o desenho e "na dúvida, as telas em `design/` valem mais que este texto".
3. Confira numa lista curta: (a) computador; (b) celular; (c) todas as telas do `PLANO.md`; (d) cores e fonte. O que faltar, me diga o que pedir no Design.
4. Salve um ponto de retorno com `DESIGN.md` e `design/` (regra 10 do `CLAUDE.md`: sem explicar). Não escreva código do app.
5. Termine com: "Desenho no projeto. Próximo passo: `/aifa:implementar` da primeira tarefa."

## B. Se não mandei nada, ou mandei como quero o visual

Desenhe você, num artifact de Design, e me mande o link. Eu posso rodar isto logo depois do `/aifa:planejar`, sem escrever nada: o plano já diz quais telas existem.

Se já existe `DESIGN.md` e o plano ganhou uma tela nova ou mudou uma tela (ideia nova), desenhe só essas telas, no mesmo artifact ou seguindo o mesmo visual, e pule as perguntas sobre a cara do app.

1. Leia o `PLANO.md` (as telas, na ordem das tarefas, e o que cada uma mostra) e o `CONTEXT.md` (o meu negócio). Sem `PLANO.md`, diga: "rode `/aifa:planejar` antes" e pare.
2. **Pergunte só o que falta sobre a cara do app**, uma pergunta por vez, pela ferramenta AskUserQuestion, com a opção recomendada primeiro ("(Recomendado)" e o porquê). No máximo 5 perguntas, e pule as que eu já respondi acima ou que o plano já responde:
   - o nome do app (sugira um a partir do negócio);
   - a cor de destaque (ofereça 3 que combinem com o negócio, com o nome da cor, nunca código);
   - o jeito: sóbrio e profissional, leve e amigável, ou ousado;
   - claro, escuro ou seguir o computador;
   - um app ou site que eu acho bonito, para servir de referência (opcional).
   **Nada técnico**: não pergunte de pixel, fonte, grade, componente ou tecnologia. Isso você decide.
3. **Crie o desenho num artifact de Design**: chame o `guide` das ferramentas de artifact com `intent: "design"` e siga o que ele mandar (`create_from_type` com o tipo Design e o título "Desenho do <nome do app>"). Desenhe:
   - **as telas do `PLANO.md`, na ordem, mais a tela de entrar**, cada uma com o que o plano decidiu (campos, contas, estados);
   - cada tela em **duas versões de verdade**: computador (1440 px), barra lateral fixa à esquerda e conteúdo em várias colunas; celular (430 px), menu embaixo e cartões empilhados. Nunca a tela do celular esticada no computador;
   - cara de software caro (Linear, Stripe, Notion Calendar) no jeito que eu escolhi, fonte forte, números grandes, estado vazio bonito, a cor e o tema escolhidos, dados de exemplo do meu negócio.
4. Mande o link do artifact e pergunte pela AskUserQuestion: "Aprovado (Recomendado)" ou "Quero ajustar". Se eu quiser ajustar, pergunte o quê, ajuste no artifact (no máximo um ajuste agora; o resto fica para o `/aifa:repaginar`), mande o link de novo e pergunte outra vez.
5. **Aprovado**: leia os arquivos do artifact, guarde as telas em `design/` e siga a seção A a partir do passo 2 (escrevendo no topo do `DESIGN.md` o link do artifact).

Se este Claude não tiver as ferramentas de artifact, diga isso em uma linha e desenhe as telas aqui mesmo, como páginas HTML em `design/` (um `design/index.html` com links para todas), abra no navegador (Mac `open`, Windows `Start-Process`, Linux `xdg-open`) e siga os passos 4 e 5 com ele no lugar do link.
