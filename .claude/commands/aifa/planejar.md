---
description: Planejar - perguntas sobre o seu negócio antes de construir; grava o PLANO.md com as tarefas
argument-hint: "<o que você quer construir, do seu jeito>"
---
Quero planejar o sistema do MEU negócio antes de construir. O que eu quero, do meu jeito:

$ARGUMENTS

Me faça as perguntas assim:

Me entreviste sobre o que eu quero até a gente ter o mesmo entendimento. Siga a árvore de decisões, resolvendo uma decisão de cada vez, na ordem em que uma depende da outra.

- **Uma pergunta por vez**, pela ferramenta AskUserQuestion. A opção recomendada vem primeiro, com "(Recomendado)" no rótulo e o porquê na descrição. Na dúvida, eu fico com ela.
- Português simples, sem jargão: quem responde pode nunca ter programado.
- **Fato que dá para descobrir olhando a pasta não vira pergunta.** Decisão é minha: pergunte e espere.
- Não faça nada antes de eu fechar.
- **Para terminar**, mostre o resumo das decisões e faça mais uma pergunta: "Fechado, pode seguir (Recomendado)" ou "Quero ajustar algo".

 Pergunte só o que muda o app: quem usa, o que ele guarda, o que eu quero ver quando abro, as contas de dinheiro, o que nunca pode acontecer, o que pode ser apagado e o que fica para depois. No máximo 12 perguntas. Lembre das regras do `CLAUDE.md` (nada que peça cartão; WhatsApp só com botão e mensagem pronta).

No fim, mostre o resumo e pergunte se fechamos. Quando eu fechar, escreva o `PLANO.md` com: Decisões, Modelo de dados (coleções e campos) e Tarefas em ordem, cada uma pequena o bastante para uma volta do `/aifa:implementar` e com o critério de aceite ("quando eu faço X, aparece Y"). Não escreva código. Depois de escrever, salve um ponto de retorno só com o `PLANO.md` (confira antes com `git rev-parse --show-toplevel` que é esta pasta) e mostre a lista de tarefas. **No máximo 7 tarefas para as 3 noites**: 2 na noite 1, 3 na noite 2 e 2 na noite 3, que também tem o `/aifa:last-day` (colocar no ar não é tarefa). Cada tarefa é uma tela inteira, com o que ela precisa (a ficha, as notas e o apagar entram junto da tela de Clientes, não viram tarefas separadas). O que não cabe vai para "Fica para depois".
