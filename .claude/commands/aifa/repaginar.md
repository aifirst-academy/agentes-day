---
description: Refaz o visual de uma tela que já existe, a partir de rascunhos ou prints
argument-hint: "<qual tela e o que você quer mudar>"
---
O pedido: $ARGUMENTS


# Repaginar

O dono chega com rascunhos. Às vezes sete de uma vez, gerados no ChatGPT em
dez minutos. Eles são **o começo da conversa, nunca a especificação**. O mock
não sabe quantos serviços cabem num agendamento, não sabe que existe "aguardando
sinal", não sabe que "visualizado" é por mensagem e não por cliente. O código
sabe. Seu trabalho é fazer o rascunho encontrar o dado — e só então desenhar.

**A regra que manda em tudo:** nenhuma prancheta nasce do mock. Ela nasce da
tabela "pergunta do dono → bloco → de onde vem". O mock entra como referência
de gosto, e só.

---

## 0. Antes de responder, leia o nível

Carregue `.claude/aifa-comum/nivel-do-aluno.md`. Se existir `.dono/projeto.md`, leia
antes: ele diz como as telas se chamam pro dono, onde o dado mora e qual é o
tema do app. Fotografia velha → avise e sugira `/afinar`.

O que muda com o nível é **quanto você explica** cada achado, não **quem
decide a hierarquia**: a hierarquia é decisão de alto nível, e é dele.

---

## 1. Receba os mocks como vieram

Não peça arquivo melhor, não peça "o Figma". Sete imagens do ChatGPT com fundo
verde num app que é creme e dourado é material suficiente.

Antes de opinar, **abra a tela atual e o modelo por baixo dela**. Sem isso a
sua opinião vale o mesmo que a do ChatGPT.

| O que descobrir | Onde olhar |
|---|---|
| a tela de hoje, bloco a bloco, na ordem | a página (`*_page.dart`, `*.tsx`) — só o `build`/`render`, não a tela inteira |
| os campos que existem de verdade | o modelo (`*_model.dart`, o tipo, o schema) |
| os estados possíveis | os `enum` — **todos os valores**, não só os que o mock desenhou |
| o que é 1 e o que é N | o campo é singular ou lista? existe outra tela pro caso N? |
| eventos que já ficam gravados | log de auditoria, mapa de notificações, `*At` |
| o tema real | o arquivo de tema: cores por nome, raio, fonte, altura de botão |

---

## 2. Diga o que o código sabe e o mock ignora

É a primeira coisa que você devolve, antes de qualquer proposta. Quase sempre
são três achados, e são sempre destes tipos:

1. **Cardinalidade.** O mock lista três serviços numerados; o modelo tem um
   `serviceName` no singular e o caso N vive em outra tela. O mock está, sem
   saber, propondo fundir duas telas — a decisão mais cara de todas.
2. **Eixos misturados.** O mock empilha "lembrete enviado → visualizado →
   confirmado → em andamento → concluído" numa linha só. No dado são dois
   eixos: o ciclo de vida do agendamento e o rastro de cada mensagem
   (enviada/entregue/lida, por mensagem). Uma timeline só, do jeito do mock,
   mente: "visualizado" é de *uma* mensagem, e saíram três.
3. **Estados que ninguém desenhou.** Todo mock desenha o caminho feliz. Os
   estados que dão dinheiro ou dor — aguardando sinal, cancelado, remarcado,
   ficou devendo, não compareceu — não estão em nenhum. Se a tela nova nasce
   só pro caminho feliz, ela quebra onde importa.

E um quarto, menor: **campo inventado**. "Local: Sala 1" bonito no mock, e não
existe no modelo. Aponte e descarte. Nunca desenhe campo que o dado não tem.

Fale isso em três parágrafos curtos, com o nome do campo e do enum. O dono não
vai ler o código; ele vai confiar que você leu.

---

## 3. Proponha a hierarquia pela pergunta, não pelo bloco

A ordem da tela é a ordem das perguntas que o dono faz quando abre ela. Monte
a tabela — é ela que vira a especificação:

| # | Pergunta do dono | Bloco | De onde vem |
|---|---|---|---|
| 1 | Quem, quando, **o quê**, quanto? | Cabeçalho | nome, data/hora, serviço, preço |
| 2 | O que eu faço agora? | Próxima ação — **1** botão primário derivado | status × resposta × mensagens × pagamento |
| 3 | O que já aconteceu? | Linha do tempo única, último evento = estado atual | auditoria + notificações + resposta + pagamento |
| 4 | Cadê o dinheiro? | Pagamento | sinal, restante, status |
| 5 | Quem é ela? | Cliente, colapsado | ficha, histórico, atalhos |
| 6 | — | Observações | notas |
| ⋮ | escape | menu: mudar status à mão, excluir | ações raras |

Três regras que saem dessa tabela e valem pra qualquer tela de detalhe:

- **Identidade sobe pro cabeçalho.** O que responde "o que é isto?" não é
  seção — é cabeçalho. Serviço, data, preço, cliente. Se o dono diz "ver o
  que fez é de primeira ordem", ele está dizendo exatamente isso.
- **Ação vira uma só, derivada.** Oito botões concorrendo viram uma tabela de
  estados no código (testável) e **um** botão na tela. O resto vai pro `⋮`.
- **Estado vira evento.** Cancelado, remarcado, pagou sinal, concluiu, pagou,
  ficou devendo: tudo isso é linha na mesma linha do tempo, com data e origem.
  Cor = significado (neutro, bom, esperando, ruim). O último evento é o estado
  atual, destacado.

Escreva a tabela de "próxima ação" com 5–6 linhas de exemplo
(`agendado + nada enviado → Enviar confirmação`, `concluído sem pagamento →
Registrar pagamento`, `aguardando sinal → Cobrar sinal`). É o que o dev vai
implementar.

Termine com **as decisões que só o dono fecha**, numeradas, no máximo quatro:
fundir com a tela N? timeline por mensagem ou por ciclo? mostrar o indicador
de risco sempre ou só acima de um limite? o estado X entra no escopo?
**Não espere a resposta pra desenhar** — assuma, diga que assumiu, e siga.

---

## 4. Monte no Claude Design, no tema real, uma prancheta por estado

Rode `/design`. Antes de escrever uma linha de prancheta, **leia o tema do
app** e copie os valores exatos: fundo, cor de card e borda, raio, cor do texto
e do texto apagado, fonte de título e de corpo, altura de botão. Um mock creme
num app creme convence; um mock verde num app creme vira "ficou bonito, mas
não é o meu".

- **Uma prancheta por estado, não por variante de layout.** Cinco pranchetas =
  cinco estados (agendado sem resposta · aguardando sinal · concluído devendo ·
  remarcado e cancelado · pago). É assim que a "próxima ação" e a linha do
  tempo provam que funcionam — mudando de prancheta pra prancheta com o mesmo
  esqueleto.
- **Notas coladas ao lado**, três: a hierarquia numerada; de onde sai cada
  evento no código; as decisões em aberto. Elas são o que sobra quando a
  conversa acabar.
- Estático. Sem barra de status falsa, sem teclado falso. Sem lorem, sem campo
  inventado, sem dado que o modelo não tem.
- Gere as pranchetas por um script (um `build.py` com as peças como funções:
  cabeçalho, próxima ação, evento, pagamento). Cinco telas à mão viram cinco
  versões divergindo na terceira rodada de ajuste.
- Antes de publicar, fotografe uma prancheta com o navegador sem janela e
  olhe. Título quebrando em duas linhas, chip empurrando o nome — você vê
  antes do dono.

Publique e mande o link com **duas frases**: o que cada prancheta mostra e o
que você assumiu. Não explique o editor.

---

## 5. Ajuste uma coisa por vez, pelo dedo do dono

O dono aponta. Cada apontada é **um** ajuste, republicado no mesmo link, com
uma frase de resposta. Os padrões que voltam sempre:

| O dono diz | O que está errado | O ajuste |
|---|---|---|
| "isso aqui ainda tá feio" (chips quebrando linha) | status misturado com ação | status vira aviso na linha do título; ações viram grade de N iguais |
| "a timeline pode ter cancelado, remarcado, pagou…" | timeline só de mensagens | unifica: todo evento gravado entra, com origem nomeada na nota |
| "ver o que fez é de primeira ordem" | identidade escondida em seção | sobe pro cabeçalho e apaga a seção que virou repetição |
| "e quando ela não vem?" | estado não desenhado | prancheta nova, mesmo esqueleto |

Regras do ajuste: mexa **só** no que ele apontou; se o ajuste fecha uma das
decisões em aberto, marque na nota (`✔ decidido 14/09`) e diga em que outra
decisão isso pesa. Nunca "aproveite" pra redesenhar o que ele não citou.

---

## 6. Saída — congele quando ele disser que ficou bom

"Fenomenal" é o sinal de parar de desenhar. Nesse momento a tela está
especificada por três coisas que já existem nas notas do canvas:

1. a tabela **pergunta → bloco → de onde vem**;
2. a tabela de **próxima ação por estado**;
3. as **decisões** — fechadas e abertas, com data.

Isso vira ticket por `/to-prd` (ou o equivalente do projeto), com o link do
canvas dentro. O que fica aberto vai como pergunta no ticket, não como
suposição escondida.

Se o dono quiser uma "foto" pra mostrar pra alguém — sócio, post, aluno —, aí
sim gere a imagem (no Claude Design) **do estado escolhido, a partir do
canvas**, nunca a partir do mock original. A foto é divulgação; o canvas é a
especificação.

---

## O que esta skill nunca faz

- Construir a tela a partir do mock, "ajustando depois".
- Desenhar campo, estado ou local que o modelo não tem.
- Pôr na linha do tempo um evento sem dizer de qual campo ele sai.
- Esperar o dono responder as quatro decisões pra começar a desenhar.
- Redesenhar o que ele não apontou.
- Perguntar "qual tamanho/qual cor" — o tema do app já respondeu.
