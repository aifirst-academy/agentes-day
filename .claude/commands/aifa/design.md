---
description: Desenho das telas - pergunta a cara do app, desenha as telas do plano (computador e celular), pede aprovação e anota o link no DESIGN.md
argument-hint: "(nada: ele pergunta)  ou <o desenho baixado do claude.ai>"
---
O que eu mandei:

$ARGUMENTS

Primeiro veja o que é isso.

## A. Se é um desenho pronto (um link do claude.ai, um comando ou texto de handoff, ou um arquivo baixado)

1. Abra o desenho (link: pelas ferramentas de artifact; arquivo: leia onde ele está). **Não copie arquivos de desenho para o projeto**: o desenho mora no link (ou no arquivo), e o `/aifa:implementar` abre de lá na hora de construir cada tela.
2. Escreva o `DESIGN.md`, curto: no topo, **onde está o desenho** (o link, ou o caminho do arquivo) e "antes de construir uma tela, abra a tela no desenho: ele vale mais que este texto"; depois as cores (com os códigos), a fonte, os espaçamentos, a estrutura no computador e no celular, os **componentes que se repetem** (botão, cartão, campo, etiqueta, menu, estado vazio...) e cada tela em uma linha, **com o nome do arquivo dela no desenho** (o `/aifa:implementar` lê esse arquivo antes de construir).
3. Confira numa lista curta: (a) computador; (b) celular; (c) todas as telas do `PLANO.md`; (d) cores e fonte. O que faltar, me diga o que pedir no Design.
4. Salve um ponto de retorno só com o `DESIGN.md` (regra 10 do `CLAUDE.md`: sem explicar). Não escreva código do app.
5. Termine com: "Desenho anotado. Próximo passo: `/aifa:implementar` da primeira tarefa."

## B. Se não mandei nada, ou mandei como quero o visual

Eu posso rodar isto logo depois do `/aifa:planejar`, sem escrever nada: o plano já diz quais telas existem.

Se já existe `DESIGN.md` e o plano ganhou uma tela nova ou mudou uma tela (ideia nova), monte o pedido só dessas telas, pedindo o mesmo visual do desenho que já existe, e pule as perguntas sobre a cara do app.

1. Leia o `PLANO.md` (as telas, na ordem das tarefas, e o que cada uma mostra) e o `CONTEXT.md` (o meu negócio). Sem `PLANO.md`, diga: "rode `/aifa:planejar` antes" e pare.
2. **Pergunte só o que falta sobre a cara do app**, uma pergunta por vez, pela ferramenta AskUserQuestion, com a opção recomendada primeiro ("(Recomendado)" e o porquê). No máximo 5 perguntas, e pule as que eu já respondi acima ou que o plano já responde:
   - o nome do app (sugira um a partir do negócio);
   - a cor de destaque (ofereça 3 que combinem com o negócio, com o nome da cor, nunca código);
   - o jeito: sóbrio e profissional, leve e amigável, ou ousado;
   - claro, escuro ou seguir o computador;
   - um app ou site que eu acho bonito, para servir de referência (opcional).
   **Nada técnico**: não pergunte de pixel, fonte, grade, componente ou tecnologia. Isso você decide e põe no pedido.
3. Escreva o pedido para o `/design`, num parágrafo corrido só (para colar de uma vez):
   - o nome e o negócio em uma frase; **o nome escolhido aparece escrito nas telas (marca na barra lateral, tela de entrar), nunca um texto de exemplo como "[Sua Agência]"**;
   - **as telas do `PLANO.md`, na ordem, mais a tela de entrar**, cada uma com o que o plano decidiu (campos, contas, estados);
   - cada tela em **duas versões de verdade**: computador (1440 px), barra lateral fixa à esquerda e conteúdo em várias colunas; celular (430 px), menu embaixo e cartões empilhados; "nunca a tela do celular esticada no computador";
   - cara de software caro (Linear, Stripe, Notion Calendar) no jeito escolhido, fonte forte, números grandes, estado vazio bonito, a cor e o tema escolhidos, dados de exemplo do meu negócio.
4. **Desenhe, pelo caminho que este Claude tem** (o `/aifa:setup` já disse qual é, no item "Desenho"):
   - **Com as ferramentas de artifact** (você tem `guide` e `create_from_type` das ferramentas de artifact): crie o desenho você mesmo, como o `/design` faria: `guide` com `intent: "design"`, depois `create_from_type` com o tipo Design e o título "Desenho do <nome do app>", e desenhe seguindo o pedido. **Escreva os arquivos do desenho na pasta temporária desta sessão (nunca no projeto), com as ferramentas de arquivo, um por vez: nunca com script (python, node), que as travas deste projeto bloqueiam**, e publique o artifact a partir dela. Para caber, faça **um arquivo por tela, com o computador e o celular lado a lado**, e um estilo compartilhado por todas; o tema escuro entra como variação de cores no mesmo arquivo, não como telas repetidas. Mande o link e pergunte pela AskUserQuestion: "Aprovado (Recomendado)" ou "Quero ajustar". Ajuste no máximo uma vez (o resto fica para o `/aifa:repaginar`). Aprovado: siga a seção A a partir do passo 2 (o desenho fica no link; nada é copiado).
   - **Sem as ferramentas de artifact**: não desenhe por outro caminho. Mostre o pedido num bloco e diga, em até 4 linhas: "Abra **claude.ai**, vá em **Artifacts**, clique em **Design** e cole o pedido. Peça no máximo um ajuste. Gostou? Baixe o desenho e rode aqui: `/aifa:design <o arquivo baixado>` (pode arrastar o arquivo para o terminal)."
