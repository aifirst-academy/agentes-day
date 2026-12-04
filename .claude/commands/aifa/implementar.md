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
- **lógica de uma tela** (filtrar, buscar, formulário, trocar a semana): teste do
  hook em `src/hooks/`, com `renderHook`, dados fixos e as ações chamadas pelo teste;
- **tela** (aparece, abre, muda): teste de tela, nos tamanhos que o projeto usa;
- **fidelidade ao desenho** (tela com desenho): o teste `tests/e2e/fiel-<tela>.spec.js`,
  escrito a partir da ficha de medidas do passo 4 (leia o desenho antes de escrevê-lo).
  A 1440×900 e a 430×932, para cada peça da ficha: está visível; tem o texto do
  desenho; está na mesma ordem e no mesmo lado (compare as posições com
  `boundingBox`); e tem as medidas do desenho (largura, altura, fonte, peso, espaço,
  canto, com `getComputedStyle`), com tolerância de 2px. Ache as peças pelo papel e
  pelo nome (`getByRole`, `getByLabel`, `getByText`), os mesmos `aria-label` do desenho.

Rode e veja falhar. Teste que já nasce verde não prova nada.

## 4. Construir

O mínimo para os testes passarem, um pedaço por vez, seguindo o desenho e as
regras do `CLAUDE.md`. Não mexa no que já funciona e não acrescente o que ninguém
pediu.

**Tela com desenho: leia o arquivo da tela no desenho antes de escrever a tela.**
O `DESIGN.md` diz onde está o desenho e o nome do arquivo de cada tela.

- **Link do claude.ai**: use as ferramentas de artifact `read_artifact`,
  `list_files` e `read_file`. Se aparecem só pelo nome (adiadas), carregue as três
  antes, numa chamada só do ToolSearch (`select:` com os nomes completos delas).
  Depois: `read_artifact` no link → `list_files` no artifact que ele indicar →
  `read_file` do arquivo da tela, no computador e no celular. Resposta que diz
  "comece por X" ou "use Y" é o caminho: siga, não desista.
- **Arquivo baixado**: leia o arquivo.

**Ficha de medidas.** Com o arquivo aberto, escreva a ficha da tela, no computador
e no celular: as regiões em ordem (barra lateral, topo, colunas, menu de baixo) e,
dentro de cada uma, as peças em ordem, com o texto e as medidas que estão escritas
no desenho (`width`, `height`, `padding`, `gap`, `font-size`, `font-weight`,
`border-radius`, a cor pela variável). É dela que sai o teste de fidelidade do
passo 3 e é por ela que se constrói.

**A tela é 100% o desenho.** Mesmas peças, mesma ordem, mesmas medidas, mesmos
textos, mesmos estados (vazio, erro, atrasado). Nada inventado e nada a mais: o que
o desenho não mostra, pergunte ou repita o jeito do desenho para a mesma peça. Peça
do desenho cuja função é de outra tarefa: monte a estrutura da tela igual (colunas,
ordem) e anote em `Falta:` qual tarefa traz a peça; nunca mude o layout para
esconder que ela falta. Textos: títulos, botões, rótulos e mensagens são os do desenho, letra por letra;
o que no desenho é exemplo ("[Sua Agência]", os clientes e valores de mostra) vira
o nome de verdade (`CONTEXT.md`) e os dados do app, e o teste de fidelidade não
confere dado de exemplo. O texto do `DESIGN.md` é um resumo e não substitui o desenho.

**Não conseguiu ler depois de seguir esses passos?** Pare antes de construir a
tela: estado `PRECISA DE VOCÊ`, dizendo o que tentou e o que voltou, e peça o
desenho baixado (no claude.ai, abra o desenho e baixe). Nunca construa a tela de
cabeça, e nunca diga "não consegui" sem ter tentado o que a mensagem sugeriu.

Monte a tela com os componentes de `src/componentes/` (reutilize o que existe;
o que o desenho repete e ainda não existe vira componente novo) e a lógica de
estado com os hooks de `src/hooks/`, como manda a
seção "Componentes (React)" do `CLAUDE.md`.

## 5. Conferir

Rode os testes até ficarem verdes: os da tarefa a cada pedaço e todos no fim.
Vermelho solto que passa ao rodar de novo: rode mais uma vez; se repetir, é
problema de verdade e se conserta agora.

Antes de dar por pronto, releia o que escreveu: conta dentro do JSX, cor escrita
na mão, peça copiada em vez de reutilizada, estado e efeitos acumulados na tela
em vez de um hook em `src/hooks/`, `key` com índice ou arquivo grande demais se
conserta agora, sem mudar o que a tela faz.

Nada de texto de exemplo na tela ("[Sua Agência]", "Lorem", "Nome do app"): o
nome do app e do negócio vêm do `DESIGN.md` e do `CONTEXT.md`. Se nenhum dos dois
diz, pergunte uma vez e anote no `CONTEXT.md`.

**Tela com desenho: confira a fidelidade.**
1. O teste `fiel-<tela>` verde, a 1440 e a 430.
2. Fotos da tela a 1440×900 e a 430×932 (Playwright, `page.screenshot` em
   `test-results/fotos/`, que não vai para o git).
3. **Revisão por outro olhar**: chame um subagente de contexto limpo (ferramenta
   Agent) só com o link do desenho, o nome do arquivo da tela e o caminho das fotos,
   sem o seu código nem a sua conclusão, pedindo: "leia o arquivo da tela no desenho
   (ferramentas de artifact `read_artifact`, `list_files`, `read_file`), olhe as
   fotos e liste cada diferença: peça que falta ou sobra, ordem, posição, tamanho,
   texto, cor, estado". Sem a ferramenta Agent, faça você, peça por peça da ficha.
4. Conserte cada diferença e repita a revisão (até 3 voltas). Diferença que fica
   vai para `Falta:`, uma por linha.

Os testes de função dizem se funciona; só a fidelidade diz se está igual ao desenho.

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

Desenho que não foi lido não é "ambiente": é passo pulado. Volte ao passo 4 e siga
a receita; se ela não funcionar, o estado é `PRECISA DE VOCÊ`.

Conte o que aconteceu, não o que devia ter acontecido: se construiu só pelo texto
do `DESIGN.md`, escreva isso; se não tentou, não escreva "não consegui".

"Fica para depois" não é motivo: volte ao passo 4.

O bloco é sempre a última coisa da resposta, mesmo quando deu errado:

```
── <tarefa> ──
Estado:    PRONTO | PAROU NO MEIO | PRECISA DE VOCÊ
Critérios: <k> de <n> funcionando
Testes:    <comando> → <passou / X falharam>
Salvo:     sim  (ou: não, e por quê)
Desenho:   conferido em <arquivos da tela>: fidelidade <k de n> medidas, revisão <0 diferenças | X diferenças>  |  NÃO conferido (por quê)  |  tela sem desenho
Confira na tela: <onde clicar e o que tem que aparecer>
Falta:     <uma linha por pendência, ou "nada">
```

**PRONTO exige:** todo critério funcionando, testes verdes, ponto de retorno
salvo e, se a tela tem desenho, `Desenho: conferido` com a fidelidade toda verde e a
revisão sem diferenças. Com `Desenho: NÃO conferido` ou diferença sobrando, nunca é
`PRONTO`. O resto é `PAROU NO MEIO` (em qual critério) ou
`PRECISA DE VOCÊ` (qual pergunta). Nunca arredonde para cima.
