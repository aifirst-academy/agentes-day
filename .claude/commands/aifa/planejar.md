---
description: Planejar - perguntas sobre o seu negócio antes de construir; grava o PLANO.md. Com plano pronto, encaixa uma ideia nova (tela nova, mudança ou só código)
argument-hint: "<o que você quer construir, do seu jeito>"
---
Quero planejar o sistema do MEU negócio antes de construir. O que eu quero, do meu jeito:

$ARGUMENTS

**Se já existe `PLANO.md`, isto é uma ideia nova no meio do caminho: siga só o modo "ideia nova" abaixo.** Se não existe, siga o planejamento completo (a partir de "Me faça as perguntas assim").

## Modo "ideia nova" (já existe `PLANO.md`)

1. Leia o `PLANO.md`, o `DESIGN.md` (se existir) e veja o que já foi feito (as tarefas prontas e as telas que existem no app).
2. Diga em uma frase como você entendeu a ideia e classifique: **tela nova**, **mudança numa tela que existe** ou **só código** (uma regra, um campo, um botão, uma conta). Se for só ajuste de visual de algo pronto, diga para usar `/aifa:repaginar` e pare; se for algo que quebrou, `/aifa:quebrou`. Se a ideia é outras pessoas testarem antes dos clientes (sócio, cliente piloto, "mostrar antes de liberar"), não é tela nem código: é **ambiente**; diga em uma linha que o `/aifa:ambiente dev` cria uma cópia no ar só para teste (depois que o app já está no ar) e pare.
3. Pergunte só o que muda a construção, uma pergunta por vez pela AskUserQuestion, recomendada primeiro, **no máximo 4**: onde aparece, o que guarda, a conta de dinheiro, o que nunca pode acontecer. Inclua sempre: "Entra agora ou fica para depois? (o plano tem no máximo 7 tarefas nas 3 noites)".
4. Quando eu fechar, atualize o `PLANO.md` no lugar: decisão nova, campos novos no modelo de dados, e a tarefa (nova, ou a existente com o critério "quando eu faço X, aparece Y" atualizado), ou a linha em "Fica para depois". Não reescreva o resto do plano. Salve um ponto de retorno só com o `PLANO.md` (regra 10: sem explicar).
5. Termine com o próximo passo, em uma linha:
   - tela nova ou mudança que muda a cara da tela: "`/aifa:design` para desenhar essa tela, depois `/aifa:implementar`";
   - só código: "`/aifa:implementar <a ideia>`";
   - ficou para depois: "Anotado no plano, em Fica para depois."

## Planejamento completo (ainda não existe `PLANO.md`)

Me faça as perguntas assim:

Me entreviste sobre o que eu quero até a gente ter o mesmo entendimento. Siga a árvore de decisões, resolvendo uma decisão de cada vez, na ordem em que uma depende da outra.

- **Uma pergunta por vez**, pela ferramenta AskUserQuestion. A opção recomendada vem primeiro, com "(Recomendado)" no rótulo e o porquê na descrição. Na dúvida, eu fico com ela.
- Português simples, sem jargão: quem responde pode nunca ter programado.
- **Fato que dá para descobrir olhando a pasta não vira pergunta.** Decisão é minha: pergunte e espere.
- Não faça nada antes de eu fechar.
- **Para terminar**, mostre o resumo das decisões e faça mais uma pergunta: "Fechado, pode seguir (Recomendado)" ou "Quero ajustar algo".

 Pergunte só o que muda o app: quem usa, o que ele guarda, o que eu quero ver quando abro, as contas de dinheiro, o que nunca pode acontecer, o que pode ser apagado e o que fica para depois. No máximo 12 perguntas. Lembre das regras do `CLAUDE.md` (nada que peça cartão; WhatsApp só com botão e mensagem pronta).

No fim, mostre o resumo e pergunte se fechamos. Quando eu fechar, escreva o `PLANO.md` com: Decisões, Modelo de dados (coleções e campos) e Tarefas em ordem, cada uma pequena o bastante para uma volta do `/aifa:implementar` e com o critério de aceite ("quando eu faço X, aparece Y"). Não escreva código. Depois de escrever, salve um ponto de retorno só com o `PLANO.md` (confira antes com `git rev-parse --show-toplevel` que é esta pasta) e mostre a lista de tarefas. **No máximo 7 tarefas para as 3 noites**: 2 na noite 1, 3 na noite 2 e 2 na noite 3, que também tem o `/aifa:last-day` (colocar no ar não é tarefa). Cada tarefa é uma tela inteira, com o que ela precisa (a ficha, as notas e o apagar entram junto da tela de Clientes, não viram tarefas separadas). O que não cabe vai para "Fica para depois".
