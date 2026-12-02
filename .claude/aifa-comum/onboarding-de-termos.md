# Onboarding de termos — a conta-gotas

> Referência compartilhada. O vocabulário técnico **não se ensina numa aula**:
> ele chega uma palavra por vez, presa a uma dor que acabou de acontecer.

---

## Por que não é uma aula, e não é um comando

Aula de vocabulário é o conteúdo mais pulado que existe, porque **palavra
aprendida sem problema para resolver não fica**. E um comando `/glossario` que o
aluno roda quando quer também não resolve: quem não sabe que precisa da palavra
não vai procurá-la.

Por isso o onboarding **não mora numa skill própria**. Ele é um comportamento que
**toda** skill do curso honra, no momento em que o aluno esbarra na coisa.

O `/aifa:comecar` abre o caderno. Depois disso, quem escreve nele são `/aifa:forma`,
`/modelo`, `/tocar`, `/provar`, `/vizinho`, `/publicar` e `/aifa:quebrou` — cada uma
na hora em que o termo aparece de verdade.

---

## O caderno

`.dono/termos.md`, no projeto do aluno. Uma linha por termo:

```
autorizacao   | 2026-09-13 | aula6 | ele viu a conta B abrir o dado da conta A | usou certo em 2026-09-20
commit        | 2026-09-10 | aula4 | ia pedir mudanca grande sem salvar        | -
webhook       | -          | -     | -                                         | -
```

Quatro estados por termo:

| Estado | O que significa | Como a skill fala |
|---|---|---|
| **não apresentado** | ele nunca viu | não use a palavra. Descreva pelo que ele vê |
| **apresentado** | viu uma vez, com o card | use a palavra **com a tradução de uma linha** |
| **em uso** | ele já usou, mesmo que torto | use direto. **Não explique de novo** |
| **dominado** | usou certo 3 vezes | use direto, e pode usar termos vizinhos |

A regra mais importante está na terceira linha: **termo que ele já usou, você
nunca mais explica.** Explicar de volta o que a pessoa acabou de dizer é a forma
mais rápida de soar condescendente.

---

## Quando apresentar

**Só quando ele esbarrar.** Nunca antes, nunca "para preparar o terreno".

| Apresente | Não apresente |
|---|---|
| ele acabou de ver duas contas enxergando o mesmo dado → **autorização** | "mais pra frente vamos falar de autorização" |
| ele vai pedir uma mudança grande e não salvou nada → **commit** | listar os 4 comandos de git de uma vez |
| a IA disse pronto e não estava → **prova** | uma aula sobre tipos de teste |

O termo chega **depois do susto**, nunca antes. O susto é o gancho.

---

## O teto: no máximo 2 por sessão

Dois termos novos por sessão de trabalho, e nunca dois no mesmo minuto. Se a
sessão já apresentou dois e aparecer um terceiro, **descreva sem nomear** e
deixe o nome para a próxima vez.

```
Ruim  → "o webhook do Stripe precisa do rawBody por causa da assinatura"
Certo → "o aviso de pagamento chega pelo caminho errado e por isso é recusado.
         Já consertei. Da próxima vez eu te explico como isso funciona."
```

Passou de dois, virou aula de vocabulário sem ninguém perceber — e o aluno para
de ouvir.

---

## O formato, sempre igual

Três batidas, nesta ordem, e nada mais:

```
┌──────────────────────────────────────────────┐
│  AUTORIZAÇÃO                                 │
│                                              │
│  O que é                                     │
│  O que você pode fazer depois de entrar.     │
│                                              │
│  Por que agora                               │
│  As duas contas que você acabou de criar     │
│  estão vendo a mesma coisa.                  │
│                                              │
│  Sem isso                                    │
│  Seu cliente lê o dado do outro cliente.     │
└──────────────────────────────────────────────┘
```

**A regra de escrita que mais se quebra:** a explicação não pode conter outro
termo que ainda não foi apresentado. "Backend é onde roda a API" tem duas
palavras desconhecidas numa frase de cinco. Antes de escrever o card, confira a
cadeia no caderno.

---

## O que o caderno NÃO faz

Não vira nota, selo, barra de progresso nem "você já aprendeu 8 de 22". O aluno
não está sendo avaliado — ele está construindo, e o caderno existe para a skill
saber como falar, não para medir ninguém.

Se ele pedir para ver, mostre o caderno inteiro, com a coluna do **gancho** junto
— porque é o gancho que faz ele lembrar, não a definição.

---

## Vizinhança

- A régua de como falar em cada nível: `nivel-do-aluno.md`
- A lista dos 22 termos e a frase pronta de cada um: `../../curso/VOCABULARIO-E-REVISAO.md`
- Quem abre o caderno: `/aifa:comecar`
