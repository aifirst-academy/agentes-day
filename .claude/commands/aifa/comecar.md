---
description: Prepara o projeto: o que é, a regra de ouro e as palavras do seu negócio
argument-hint: "[o que é o seu projeto, em uma frase]"
---
O pedido: $ARGUMENTS


# Começar

Esta é a primeira skill que o dono do app roda na vida. Ele não sabe nenhuma
palavra técnica ainda, e **não vai aprender nenhuma aqui** — fora uma, no fim.

Carregue `.claude/aifa-comum/nivel-do-aluno.md` e `.claude/aifa-comum/onboarding-de-termos.md`
antes de falar qualquer coisa. Aqui o nível é **1 em tudo**, por definição.

---

## 1. Descubra a porta antes de perguntar

Olhe a pasta. Não pergunte o que dá para ver:

| O que você encontra | Porta |
|---|---|
| pasta vazia, ou só arquivos soltos | **A — do zero** |
| já tem código, `package.json`, histórico | **B — resgate** |

Diga qual detectou, em uma frase, e siga. Se errar, ele corrige — e corrigir uma
frase é mais barato que responder uma pergunta.

---

## 2. A entrevista — quatro perguntas, uma por vez

Nenhuma é técnica. Espere a resposta antes da próxima.

1. **Em uma frase, o que esse app resolve, e para quem?**
2. **Quem usa: só você, ou outras pessoas também?**
3. **Tem alguma coisa que, se sumir, dá problema de verdade?** (dado de cliente,
   dinheiro, cadastro)
4. **Alguém já usa isso hoje de algum jeito?** (planilha, caderno, WhatsApp)

A 3 é a que mais importa: ela é o que vai virar a regra de ouro. Se ele disser
"nada", pergunte de novo com exemplo — quase sempre tem.

**Desafie o vago.** "Um sistema pra organizar" não serve. Organizar o quê, para
quem, em vez de quê. Não aceite a primeira resposta genérica, e não faça isso
parecer prova: você está ajudando a pensar, não corrigindo.

---

## 3. Escreva o chão

Quatro arquivos. Escreva, mostre, e explique cada um em uma linha.

**`CLAUDE.md`** — cinco blocos, nesta ordem:

```
1. O que é este projeto        (a frase da pergunta 1)
2. 🛑 A REGRA DE OURO          (o que NUNCA pode acontecer — da pergunta 3)
3. Como rodar                  (os comandos, preenchidos pelo primeiro /aifa:implementar)
4. O que nunca fazer           (começa vazio; cresce a cada susto)
5. Vocabulário                 (aponta para o CONTEXT.md)
```

A regra de ouro vai **no topo, em caixa alta**, e o motivo é concreto: quem lê
o arquivo lê de cima para baixo, e o que é inegociável não pode estar na linha
400.

**No AI First Day o `CLAUDE.md` já existe** (em `.claude/CLAUDE.md`) e traz a base técnica (stack,
modelo de dados, regras). Não apague nada dela: escreva os cinco blocos **acima**
da linha `<!-- O /aifa:comecar escreve acima desta linha -->`, e deixe o resto como está.

**`CONTEXT.md`** — o glossário do negócio dele. Começa com os nomes que
apareceram na entrevista. **Só termos do mundo dele**, nada de implementação.

**`.dono/termos.md`** — o caderno de termos, vazio, no formato de
`onboarding-de-termos.md`.

**`.dono/nivel.md`** — uma linha: `Nível: tudo 1`.

---

## 4. O ponto de retorno

O ponto de retorno é **desta pasta e de nenhuma outra**. Antes de qualquer commit:

1. Rode `git rev-parse --show-toplevel`.
2. Se der erro (ainda não é repositório) **ou** se a resposta for OUTRA pasta (a
   pasta foi criada dentro de outro projeto do git), rode `git init` aqui
   dentro. Nunca faça commit no repositório de fora: em 22/11 um ensaio gravou o
   ponto de retorno do aluno no repositório do professor.
3. Confira de novo: agora `git rev-parse --show-toplevel` tem que ser esta pasta.
4. `git add` só dos arquivos que você escreveu, e o primeiro commit.

Nunca `git push`.

Faça tudo isso **sem explicar git, commit nem ponto de retorno**: no AI First Day esse assunto é apresentado na sexta (regra 10 do `.claude/CLAUDE.md`). Para o dono, diga só "pasta preparada".

---

## 5. Instale as travas, e mostre o que cada uma impede

No AI First Day as travas **já vêm instaladas**: o `.claude/hooks/travas.mjs`
roda antes de cada comando do terminal (está ligado em `.claude/settings.json`).
Rode `node .claude/hooks/travas.mjs --lista` para conferir que estão ativas. Depois
**mostre a lista**, em português, do ponto de vista dele:

```
O que eu não vou deixar acontecer, a partir de agora:

  ⛔ apagar ou escrever direto no que seus clientes usam
  ⛔ mandar construir sem teto de gasto
  ⛔ publicar sem o teste que prova que um cliente não lê o dado do outro
  ⚠️ fechar uma tarefa sem prova de que funciona
  ⚠️ insistir depois de duas falhas no mesmo ponto
```

As quatro primeiras **não saem nunca**. As duas últimas viram aviso quando ele
já tiver mostrado que não precisa.

Diga também que existe saída: qualquer trava aceita `--assumo`, que **pede o
motivo por escrito** e deixa passar (aqui: o comando termina com
`# assumo: <motivo>`, e o motivo fica anotado em `.dono/assumidos.md`). Não é para ele nunca passar por cima — é
para nunca passar por cima **sem perceber**.

---

## 6. Feche mandando para a próxima

```
PRONTO. Seu projeto está preparado.

  o que é          <uma frase>
  a regra de ouro  <o que nunca pode acontecer>
  pasta preparada ✅
  travas instaladas ✅

PRÓXIMO PASSO
  /aifa:planejar <o que você quer construir>
           eu faço as perguntas sobre o seu negócio e escrevo o plano.
```

A stack já está decidida no `.claude/CLAUDE.md`: não pergunte sobre ela.

---

## Portões desta skill

- **Não escreva código.** Nenhum. Aqui é preparação, não app.
- **Não mude a stack**: ela já está no `.claude/CLAUDE.md`.
- **Não apresente nenhum termo técnico hoje.** O ponto de retorno é apresentado na sexta.
- **Não siga sem a resposta 3.** Sem ela não existe regra de ouro, e sem regra de
  ouro o projeto nasce sem o único bloco que não é negociável.

---

## Vizinhança

`.claude/aifa-comum/nivel-do-aluno.md` · `.claude/aifa-comum/onboarding-de-termos.md` ·
`/aifa:planejar` (logo depois) · `/aifa:quebrou` (quando algo não funcionar)
