---
description: Desenha as telas do seu app no Claude Design (computador e celular) e traz o desenho aprovado para o projeto
argument-hint: "<como você quer o visual: o seu negócio, cores, um app que você acha bonito>"
---
Quero o desenho das telas do meu app antes de construir. Como eu quero o visual, do meu jeito:

$ARGUMENTS

## 1. Desenhar no Claude Design

1. Leia o `PLANO.md` (as telas e a ordem das tarefas) e o `CONTEXT.md` (o meu negócio). Sem `PLANO.md`, diga: "rode `/aifa:planejar` antes" e pare.
2. Crie o desenho no **Claude Design** com as ferramentas de artifact deste Claude: chame o `guide` com `intent: "design"` e siga o que ele mandar (normalmente `create_from_type` com o tipo Design e um título como "Desenho do <nome do app>"). Se essas ferramentas não existirem aqui, pule para a seção 4.
3. Desenhe **as telas do `PLANO.md`, na ordem das tarefas, mais a tela de entrar**, cada uma em DUAS versões de verdade:
   - **computador (1440 px)**: barra lateral fixa à esquerda com o menu, conteúdo em várias colunas;
   - **celular (430 px)**: menu embaixo, cartões empilhados. Nunca a tela do celular esticada no computador.
   Cara de software caro (Linear, Stripe, Notion Calendar): fonte forte, números grandes, cores sóbrias com um destaque, estado vazio bonito. Dados de exemplo do MEU negócio (nomes, valores e serviços que fazem sentido para ele). Siga o que eu pedi acima sobre cores e estilo.
4. Me mande o link e diga em 2 linhas: "Abra o link e olhe as telas. Se quiser mudar algo, me diga aqui (no máximo um ajuste agora; o resto se acerta depois com `/aifa:repaginar`). Se gostou, diga: aprovado."
5. Ajuste no Claude Design o que eu pedir e mande o link de novo. Não escreva código do app nesta etapa.

## 2. Quando eu disser "aprovado": trazer para o projeto

1. Leia os arquivos do desenho no Claude Design e guarde as telas na pasta `design/` deste projeto (uma por tela, sem mudar nada).
2. Escreva o `DESIGN.md` a partir do que está nas telas: cores (com os códigos), fonte, espaçamentos, a estrutura no computador e no celular, e cada tela com o que aparece nela. No topo: o link do desenho e "na dúvida, as telas em `design/` valem mais que este texto".
3. Confira numa lista curta: (a) computador; (b) celular; (c) todas as telas do `PLANO.md`; (d) cores e fonte. Salve um ponto de retorno com `DESIGN.md` e `design/` (regra 10 do `CLAUDE.md`: sem explicar).
4. Termine com: "Desenho no projeto. Próximo passo: `/aifa:implementar` da primeira tarefa."

## 3. Se eu colar um desenho que já fiz

Se em vez de descrever eu colar o que o Claude Design deu em **Exportar > Handoff para o Claude Code** (um comando, um link ou o caminho de um ZIP), não desenhe de novo: busque esse desenho, guarde em `design/` e siga a seção 2 a partir do passo 2.

## 4. Se este Claude não tem as ferramentas do Claude Design

Não pare e não mande o aluno para outro lugar: **desenhe as telas aqui mesmo**, do mesmo jeito da seção 1 (as telas do `PLANO.md` mais a de entrar, computador e celular, dados do meu negócio), como páginas HTML estáticas na pasta `design/` (uma por tela, com as duas versões lado a lado, e um `design/index.html` com links para todas). Abra o `design/index.html` no navegador (Mac `open`, Windows `Start-Process`, Linux `xdg-open`) e siga os passos 4 e 5 da seção 1 com ele no lugar do link. Quando eu disser "aprovado", siga a seção 2 a partir do passo 2. Essas páginas são só o desenho: o app de verdade nasce no `/aifa:implementar`.
