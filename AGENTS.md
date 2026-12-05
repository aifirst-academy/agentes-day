<!-- aifa:inicio (gerado por .claude/aifa-comum/instalar.mjs; o resto deste arquivo é seu) -->
# AI First Day

As regras deste projeto estão em `.claude/CLAUDE.md`: **leia e siga em toda tarefa** (o Claude Code lê esse arquivo sozinho; o Codex lê este `AGENTS.md`). Onde lá estiver `/aifa:nome`, no Codex é a skill `$aifa-nome`. Os fluxos estão em `.claude/commands/aifa/` e as skills do Codex em `.agents/skills/aifa-*/`.

## As travas, como regra

No Claude Code elas bloqueiam sozinhas (hook em `.claude/settings.json`). **No Codex esse bloqueio automático não existe**: siga estas regras você mesmo, mesmo se pedirem, e nunca diga que as travas estão ativas aqui.

- Não apagar dados: nada de `rm -rf`, `git reset --hard`, `git clean`, apagar o banco, `firebase projects:delete`, `firebase firestore:delete`, `firebase hosting:disable`.
- Nunca `firebase logout` (tira todas as contas de uma vez).
- Nunca `git push`: o código não sai deste computador.
- Ponto de retorno (commit) só nesta pasta: confira com `git rev-parse --show-toplevel` antes.
- Não criar projeto por cima da pasta: nunca `npm create`, `npm init`, `create-vite` ou `--overwrite`.
- Arquivo do app se grava com a ferramenta de editar arquivo, nunca pelo terminal (`cat >`, `tee`, `sed -i`, `python`, `perl`).
- Publicar só com um ponto de retorno salvo e com o teste que prova que uma conta não vê o dado da outra (`$aifa-quem-ve`).

## Os comandos

| Claude Code | Codex | O que faz |
|---|---|---|
| `/aifa:ambiente` | `$aifa-ambiente` | Ambientes do app (local, prod e, quando precisar, dev) - mostra os que você tem e cria o dev passo a passo |
| `/aifa:comecar` | `$aifa-comecar` | Prepara o projeto: o que é, a regra de ouro e as palavras do seu negócio |
| `/aifa:criterios` | `$aifa-criterios` | Escreve os critérios de aceite (o que o app tem que fazer) no CRITERIOS.md |
| `/aifa:design` | `$aifa-design` | Desenho das telas - pergunta a cara do app, desenha as telas do plano (computador e celular), pede aprovação e anota o link no DESIGN.md |
| `/aifa:implementar` | `$aifa-implementar` | Constrói uma tarefa seguindo o loop: entender, combinar o pronto, testar antes, construir, conferir, salvar e resumir |
| `/aifa:last-day` | `$aifa-last-day` | Sexta (last day) - tira o app do local e põe no ar (prod); você configura tudo pelo terminal e eu só clico onde precisa |
| `/aifa:ligar-nuvem` | `$aifa-ligar-nuvem` | Cola a configuração de um projeto Firebase (prod ou dev) no app |
| `/aifa:local` | `$aifa-local` | Abre o app no seu computador (e no celular, na mesma rede) - liga o servidor local e abre o navegador |
| `/aifa:nao-mudou` | `$aifa-nao-mudou` | A tela não mudou depois do pedido? Descobre por quê |
| `/aifa:planejar` | `$aifa-planejar` | Planejar - perguntas sobre o seu negócio antes de construir; grava o PLANO.md. Com plano pronto, encaixa uma ideia nova (tela nova, mudança ou só código) |
| `/aifa:publicar` | `$aifa-publicar` | Põe a versão nova do app no ar - no prod, ou primeiro no dev se você tiver um |
| `/aifa:quebrou` | `$aifa-quebrou` | Algo não funciona? Descreve do seu jeito: ele descobre o que quebrou antes de consertar |
| `/aifa:quem-ve` | `$aifa-quem-ve` | Prova que outra conta não vê nem grava os seus dados, antes de publicar |
| `/aifa:reiniciar` | `$aifa-reiniciar` | Volta o projeto para um ponto de retorno que funcionava |
| `/aifa:repaginar` | `$aifa-repaginar` | Refaz o visual de uma tela que já existe, a partir de rascunhos ou prints |
| `/aifa:setup` | `$aifa-setup` | Prepara o computador para construir - confere e instala o que faltar (Node, Git) e prepara a pasta |
| `/aifa:testes` | `$aifa-testes` | Transforma os critérios de aceite (CRITERIOS.md) em testes automáticos e roda |
| `/aifa:update` | `$aifa-update` | Atualiza os agentes do AI First Day (comandos /aifa:, travas) para a versão mais nova, sem perder o que é seu |

Comece por `$aifa-setup` e depois `$aifa-comecar`. Skill nova não apareceu? Saia (`/quit`) e abra `codex` de novo nesta pasta.
<!-- aifa:fim -->
