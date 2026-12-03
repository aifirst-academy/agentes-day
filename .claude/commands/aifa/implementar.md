---
description: Constrói uma tarefa seguindo o loop: entender, combinar o pronto, testar antes, construir, conferir, salvar e resumir
argument-hint: "<o que você quer construir, do seu jeito>"
---
O pedido: $ARGUMENTS


# Implementar: o loop

O mesmo loop serve para o primeiro sistema e para o décimo. Esta skill não sabe
o que o app faz: o **o quê** vem da tarefa, e o **como** deste projeto (pastas,
comandos de teste, desenho, regras) vem do `CLAUDE.md`. Quem pede pode nunca ter
programado: fale em português simples e explique o que muda na tela.

```
1 Entender → 2 Combinar o pronto → 3 Testar antes → 4 Construir
   → 5 Conferir → 6 Salvar → 7 Resumir
```

Uma tarefa por volta. Terminou a volta, a próxima tarefa começa do 1.

---

## 1. Entender

- Qual é a tarefa: a que foi pedida agora ou, se ninguém disse, a próxima ainda não
  feita do plano do projeto (o `CLAUDE.md` diz onde ele fica).
- Leia o que já existe antes de mudar: o desenho, as regras e o código da parte que
  a tarefa toca.
- Diga em uma linha o que vai fazer: *"Vou construir o funil de vendas."*

Tarefa grande demais para uma volta? Divida e faça só o primeiro pedaço.

## 2. Combinar o pronto

Escreva os critérios de aceite numerados, cada um do jeito que dá para ver na tela:
*"quando eu faço X, aparece Y"*. Junte os do pedido, os do plano e os do arquivo de
critérios do projeto, se houver. Mostre em até 6 linhas.

**Sem critério não se constrói.** Se não dá para dizer quando está pronto, pergunte
(uma pergunta, com a resposta que você recomenda).

## 3. Testar antes

Cada critério vira um teste, antes do código:

- **conta ou regra** (total, atraso, "não duplica", "não deixa marcar em cima"):
  teste rápido da função, com datas e valores fixos, nunca "hoje";
- **tela** (aparece, abre, muda): teste de tela, nos tamanhos que o projeto usa.

Rode e veja falhar. Teste que já nasce verde não prova nada.

## 4. Construir

O mínimo para os testes passarem, um pedaço por vez, seguindo o desenho e as
regras do `CLAUDE.md`. Não mexa no que já funciona e não acrescente o que ninguém
pediu.

Tela com desenho: abra a tela no link do `DESIGN.md` e implemente direto dele.
Monte a tela com os componentes de `src/componentes/` (reutilize o que existe;
o que o desenho repete e ainda não existe vira componente novo), como manda a
seção "Componentes (React)" do `CLAUDE.md`.

## 5. Conferir

Rode os testes até ficarem verdes: os da tarefa a cada pedaço e todos no fim.
Vermelho solto que passa ao rodar de novo: rode mais uma vez; se repetir, é
problema de verdade e se conserta agora.

Antes de dar por pronto, releia o que escreveu: conta dentro do JSX, cor escrita
na mão, peça copiada em vez de reutilizada, `key` com índice ou arquivo grande
demais se conserta agora, sem mudar o que a tela faz.

Nada de texto de exemplo na tela ("[Sua Agência]", "Lorem", "Nome do app"): o
nome do app e do negócio vêm do `DESIGN.md` e do `CONTEXT.md`. Se nenhum dos dois
diz, pergunte uma vez e anote no `CONTEXT.md`.

O teste não substitui o olho de quem pediu: diga onde clicar e o que tem que
aparecer, no computador e no celular.

## 6. Salvar

Com tudo verde, salve o ponto de retorno (commit) **só no repositório desta
pasta**: confira com `git rev-parse --show-toplevel` antes; se não for esta pasta,
pare e peça `git init` aqui. `git add` só do que a tarefa mexeu. Mensagem curta
dizendo o que ficou pronto. Nunca `git push`. Faça isso sem explicar git ao dono (veja a regra 10 do `CLAUDE.md`).

## 7. Resumir

Antes do bloco, volte nos critérios do passo 2 e marque um a um. Só três motivos
deixam parar com critério aberto, e a linha `Falta:` diz qual:

- **ambiente**: o computador, a internet ou o limite do plano não deixou;
- **regra do projeto**: pedia algo proibido (custo, cartão, apagar dados, publicar);
- **decisão de quem pediu**: o critério dá para ler de dois jeitos (diga os dois).

"Fica para depois" não é motivo: volte ao passo 4.

O bloco é sempre a última coisa da resposta, mesmo quando deu errado:

```
── <tarefa> ──
Estado:    PRONTO | PAROU NO MEIO | PRECISA DE VOCÊ
Critérios: <k> de <n> funcionando
Testes:    <comando> → <passou / X falharam>
Salvo:     sim  (ou: não, e por quê)
Confira na tela: <onde clicar e o que tem que aparecer>
Falta:     <uma linha por pendência, ou "nada">
```

**PRONTO exige as três coisas:** todo critério funcionando, testes verdes e ponto
de retorno salvo. O resto é `PAROU NO MEIO` (em qual critério) ou
`PRECISA DE VOCÊ` (qual pergunta). Nunca arredonde para cima.
