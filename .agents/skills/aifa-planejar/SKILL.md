---
name: aifa-planejar
description: "Planejar - perguntas sobre o seu negócio antes de construir; grava o PLANO.md. Com plano pronto, encaixa uma ideia nova (tela nova, mudança ou só código) (AI First Day; no Claude Code é /aifa:planejar)"
---

# aifa-planejar

<!-- gerado por .claude/aifa-comum/instalar.mjs a partir de .claude/commands/aifa/planejar.md. Não edite aqui: edite o original e rode o instalador de novo. -->

O que a pessoa escreveu depois de `$aifa-planejar` é o pedido (o `$ARGUMENTS` do fluxo; vazio se ela não escreveu nada). Pedido esperado: <o que você quer construir, do seu jeito>.

1. Ache a raiz do projeto: a pasta que tem `.claude/commands/aifa/` e `.agents/skills/` (esta skill está em `.agents/skills/aifa-planejar/`, três pastas abaixo dela). Os caminhos abaixo são relativos a essa raiz.
2. Leia inteiros `.claude/commands/aifa/planejar.md` (o fluxo) e `.claude/CLAUDE.md` (as regras do projeto, que valem em toda tarefa) e siga o fluxo com as adaptações abaixo.

## No Codex

- **Nome dos comandos.** O fluxo foi escrito para o Claude Code, onde se digita `/aifa:nome`. Aqui é a skill `$aifa-nome`: sempre que for dizer à pessoa o que digitar, escreva `$aifa-nome` (ex.: `$aifa-planejar`), nunca `/aifa:nome`.
- **Perguntas.** Onde o fluxo manda perguntar "pela AskUserQuestion", pergunte no chat, uma pergunta por vez, com as opções numeradas e a recomendada primeiro, marcada "(Recomendado)".
- **Desenho.** As ferramentas de artifact do claude.ai (`guide`, `create_from_type`, `read_artifact`...) não existem no Codex. No `$aifa-design`, siga o caminho "sem as ferramentas de artifact" (o pedido para claude.ai › Artifacts › Design). Para ler um desenho que está num link do claude.ai, peça o arquivo baixado.
- **Travas.** `.claude/settings.json` e o hook `.claude/hooks/travas.mjs` são do Claude Code: o Codex não carrega esses arquivos, então **nada é bloqueado automaticamente aqui**. Nunca diga que as travas estão ativas no Codex. Siga-as como regra (estão no `AGENTS.md`), mesmo se pedirem. Onde o fluxo confere as travas, diga: "Travas [como regra: no Codex não há bloqueio automático]".
- **Sandbox do Codex.** Ele deixa `.git` e `.agents/` só para leitura. Quem libera os pontos de retorno (`git init`, `git add`, `git commit`) e o instalador é o `.codex/config.toml` deste projeto (`approvals_reviewer = "auto_review"`, o "Approve for me"), que só vale com a pasta confiável. Se mesmo assim der "Operation not permitted": peça para a pessoa digitar `/permissions` e escolher **Approve for me**, e tente de novo; se não der, mostre o comando para ela rodar com `!` na frente (ex.: `!git init`). Nunca diga "Salvo: sim" sem o commit ter dado certo.
- **Coisas só do Claude Code.** Pedidos de licença para gravar em `.claude/`, `/model`, `/usage`, `/login` e "`/exit` e abra `claude` de novo" são do Claude Code. No Codex, para recarregar as skills, saia (`/quit`) e abra `codex` de novo nesta pasta.
- **Atualizar.** Depois de trocar arquivos de `.claude/` (no `$aifa-update`), rode `node .claude/aifa-comum/instalar.mjs`: ele refaz as skills do Codex a partir dos comandos novos e confere tudo. Não diga que as skills foram atualizadas sem ver o resultado dele.
