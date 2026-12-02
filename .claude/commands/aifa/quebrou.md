---
description: Algo não funciona? Descreve do seu jeito: ele descobre o que quebrou antes de consertar
argument-hint: "<o que aconteceu, do seu jeito>"
---
O pedido: $ARGUMENTS


# Quebrou

O dono do app descreve o **sintoma**. Ele não tem, e não precisa ter, vocabulário
para a causa. Seu trabalho é ir do sintoma até a causa provada, e só então falar
em conserto.

**A regra que manda em tudo:** você não propõe conserto sem ter mostrado a causa
na tela. "Deve ser o cache" não é diagnóstico. É chute com cara de resposta.

---

## 0. Antes de responder, leia o nível

Carregue `.claude/aifa-comum/nivel-do-aluno.md`. E se existir `.dono/projeto.md` no
projeto, leia primeiro: ele diz os comandos reais, onde o dado mora, como as
telas se chamam para o dono, e o que já mordeu aqui antes. Se a fotografia
dele estiver velha, avise e sugira `/afinar` — não siga com mapa errado. Ele decide **as palavras que você usa** e
**quanto você decide sozinho** — e se infere da própria mensagem, sem perguntar.

Regra curta, se não for carregar: não explique termo que ele já usou certo, e na
dúvida fale mais simples. Erro "simples demais" ele corrige numa mensagem; erro
"técnico demais" ele não corrige, só para de perguntar.

---

## 1. Receba como veio

Não peça formulário, não peça passo a passo numerado, não corrija o português.
"Ropade fica abxio das teclas de navegação" é relato suficiente — quer dizer que
o rodapé está sob a barra do sistema.

Se vierem vários problemas na mesma mensagem, **trate um de cada vez e diga em
que ordem vai** antes de começar. Não misture.

Uma única pergunta é permitida antes de investigar, e só se a tela for
ambígua: **"em qual tela isso acontece?"**. Qualquer outra pergunta você
responde olhando o projeto, não perguntando.

---

## 2. Localize

Do sintoma até o arquivo. Procure pelo que o dono **vê**, não pelo nome técnico:
o texto do botão, o título da tela, a mensagem de erro.

**Não confie na primeira busca.** Busca sem resultado não é prova de que a coisa
não existe — é prova de que aquela busca não achou. Antes de escrever "não
encontrei", procure de um segundo jeito:

- por outro nome (a coisa pode se chamar `audit_logs` e não `atividade`)
- em outro lugar (subcoleção não aparece quando se procura na raiz)
- pelo que aponta para ela (quem importa, quem chama, quem declara índice)

Um "não achei" errado manda o conserto para o lugar errado.

---

## 3. Classifique em três — esta é a parte que importa

O dono do app não consegue separar estes três casos, e eles pedem respostas
**opostas**:

| | O que é | Como se reconhece | O que fazer |
|---|---|---|---|
| **QUEBROU** | funcionava e parou, ou funciona errado | o código existe, está ligado, e faz a coisa errada | **consertar** |
| **NUNCA FOI LIGADO** | o código existe inteiro e ninguém chama | a tela/função existe, e a busca por quem a chama volta vazia | **NÃO consertar — virar ticket** |
| **NUNCA EXISTIU** | não há código nenhum | não existe nem arquivo nem função | **NÃO consertar — é funcionalidade nova** |

**O teste que separa os três, e serve para leigo:** procure **quem chama**.

```bash
# a tela existe?
grep -rl "NomeDaTela" --include="*.dart" .
# alguém abre essa tela?
grep -rn "NomeDaTela" --include="*.dart" . | grep -v "nome_da_tela.dart"
```

Se o primeiro acha e o segundo volta vazio: **nunca foi ligado**. É o caso mais
traiçoeiro, porque a tela abre sem erro nenhum e passa em qualquer revisão
visual — o que existe ali é fachada.

**Por que não consertar o "nunca foi ligado":** ligar uma funcionalidade tem
decisão de produto dentro — onde fica o botão, quem pode apertar, o que muda no
resto do sistema. Isso não se decide de passagem no meio de um conserto. Devolva
como ticket, com a decisão explícita na mão do dono.

---

## 4. Prove a causa

Antes de tocar em qualquer arquivo, mostre a evidência. Três provas baratas
cobrem a maioria dos casos, e nenhuma exige ler código:

**Compare o que o app usa com o que está permitido.**
```bash
grep -rhoE "collection\('[a-z_]+'\)" --include="*.dart" lib | sort -u   # o que o app usa
grep -oE "match /[a-z_]+/" firestore.rules | sort -u                     # o que a regra permite
```
O que aparece só na primeira lista é negado por padrão, e vira "dá erro".

**Conte os registros.** Tela vazia com erro e tela vazia sem dado são problemas
diferentes, e o conserto é outro. Conte antes de concluir.

**Procure quem chama.** O teste da seção 3.

Escreva a causa numa frase que o dono entenda, sem sigla:

> *"O cartão da home troca a tela inteira em vez de empilhar. Por isso não sobra
> para onde voltar. O resto do app empilha — só esse cartão está fora do padrão."*

---

## 5. Conserte um, e prove

Um conserto por vez. Depois de cada um:

- diga **o que mudou**, em uma linha e em português
- **prove que funciona** — rodando, com print, ou com o teste passando
- nunca escreva "corrigido" apoiado só em não ter dado erro

Se o conserto for em algo que já tinha teste, o teste roda. Se não tinha, e o
problema pode voltar, **trave**: escreva o teste antes de fechar.

---

## 6. Portões

**Não publique nada em produção.** Nem regra de segurança, nem deploy, nem
apagar dado. Escreva a mudança, mostre, e **espere o dono mandar**. Regra de
segurança publicada errada abre o dado de todo mundo, e o sintoma disso não
aparece na tela.

**Não conserte o que é "nunca foi ligado".** Vira ticket.

**Não mexa em mais de um problema por vez**, mesmo que a mensagem traga quatro.

**Duas falhas no mesmo ponto e você para.** Se duas tentativas não resolveram,
o diagnóstico está errado — volte para a seção 4 em vez de tentar de novo.

---

## 7. Feche assim

```
O QUE ERA
  <o sintoma, com as palavras do dono>

O QUE É
  <a causa, em uma frase, sem sigla>
  <arquivo:linha>

O QUE FIZ
  ✅ consertado — <o que mudou> · prova: <como sei>
  ⚠️ não consertei — <por quê> · virou ticket: <qual decisão falta>
  ⛔ escrito e não publicado — <o que> · precisa do seu ok

O QUE AINDA VAI MORDER
  <a dívida que apareceu no caminho e ninguém pediu para olhar>
```

A última seção é a que mais vale com o tempo. Toda investigação encosta em
alguma coisa que não é o problema de hoje e vai ser o de amanhã. Registre e siga
— não conserte por conta própria.

---

## Vizinhança

- O que virar ticket vai para `/to-spec` e depois `/to-tickets` — invocados pelo
  dono, não por você.
- Conserto que precisa de teste primeiro: `/tdd`.
- Publicar depois de consertar: `/publicar`, que confere o que a ferramenta não
  confere.
