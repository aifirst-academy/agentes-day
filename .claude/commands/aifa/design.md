---
description: Desenho das telas - monta o pedido para o Design do Claude (claude.ai) e depois traz o desenho aprovado para o projeto
argument-hint: "<como você quer o visual>  ou, depois de desenhar: <o link do desenho ou o handoff>"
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

## B. Se é como eu quero o visual (ou se não mandei nada)

Monte o pedido que eu vou colar no Design do Claude. Não desenhe nada aqui.

1. Leia o `PLANO.md` (as telas, na ordem das tarefas) e o `CONTEXT.md` (o meu negócio). Sem `PLANO.md`, diga: "rode `/aifa:planejar` antes" e pare.
2. Escreva o pedido, em português simples, na voz de quem pede:
   - o meu negócio em uma frase e o que o sistema organiza;
   - **as telas do `PLANO.md`, na ordem, mais a tela de entrar**, cada uma com o que aparece nela, em uma linha;
   - **duas versões de verdade**: no computador (1440 px), barra lateral fixa à esquerda com o menu e conteúdo em várias colunas; no celular (430 px), menu embaixo e cartões empilhados; "não quero a tela do celular esticada no computador";
   - cara de software caro (Linear, Stripe, Notion Calendar), fonte forte, números grandes, estado vazio bonito, e o que eu disse sobre cores e estilo;
   - "mostra no computador e no celular, com dados de exemplo do meu negócio".
3. Grave o pedido em `design/pedido.txt` e mostre-o num bloco para eu copiar.
4. Diga, em até 4 linhas:
   - "Abra **claude.ai**, vá em **Artifacts**, clique em **Design** e cole o pedido."
   - "Peça no máximo um ajuste lá. O resto se acerta depois, com `/aifa:repaginar`."
   - "Gostou? Copie o link do desenho (ou o que o botão de levar para o Claude Code der) e cole aqui: `/aifa:design <o que copiou>`."
