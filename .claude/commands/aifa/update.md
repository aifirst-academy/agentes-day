---
description: Atualiza os agentes do AI First Day (comandos /aifa:, travas) para a versão mais nova, sem perder o que é seu
---
Quero atualizar os agentes desta pasta para a versão mais nova do GitHub, sem perder nada do meu projeto.

Antes de começar, me avise em uma linha: "Vou pedir licença para gravar na pasta .claude: responda Yes em cada pedido." (o Claude Code sempre pede permissão para mexer em `.claude/`).

1. **Baixe a versão nova na pasta escondida `.aifa-update/`, aqui dentro** (ela nunca vai para o seu app nem para o ponto de retorno):
   - se `.gitignore` não tem a linha `.aifa-update/`, acrescente;
   - se `.aifa-update/` não existe: `git clone --depth 1 https://github.com/aifirst-academy/agentes-day .aifa-update`;
   - se já existe: `git -C .aifa-update pull --ff-only` (se falhar, me diga e pare).
   Anote a versão (`git -C .aifa-update log -1 --format=%h`). Se for igual à de `.claude/aifa-comum/versao.txt`, diga "Já está na versão mais nova" e pare.
2. **Compare** `.aifa-update/.claude` com o `.claude` daqui (`git diff --no-index --stat .claude .aifa-update/.claude`) e separe o que mudou.
3. **Troque inteiros** (são dos agentes, não seus), lendo de `.aifa-update/.claude` e gravando com as ferramentas de arquivo, um por vez: tudo em `.claude/commands/aifa/`, `.claude/hooks/` e `.claude/aifa-comum/`. Arquivo novo entra; nenhum arquivo SEU fora dessas pastas é tocado.
4. **`.claude/settings.json`: junte, não troque.** Acrescente as permissões (`allow` e `deny`) e os hooks que a versão nova tem e esta não tem. Não tire nada que já está aqui.
5. **`.claude/CLAUDE.md`: nunca sobrescreva.** Ele tem coisas do seu projeto (a regra de ouro, o que o `/aifa:comecar` escreveu). Compare com o da versão nova e aplique só as regras e trechos que mudaram nos agentes, editando no lugar. Se um trecho mudou dos dois lados, mantenha o seu e me diga em uma linha o que a versão nova sugere.
6. **As skills do Codex**: rode `node .claude/aifa-comum/instalar.mjs`. Ele refaz `.agents/skills/aifa-*` a partir dos comandos novos e o bloco do AI First Day no `AGENTS.md` (o resto do `AGENTS.md` é seu e fica), e confere tudo. Se ele apontar problema, me mostre e pare.
7. Grave a versão nova em `.claude/aifa-comum/versao.txt` e salve um ponto de retorno só com `.claude/`, `.agents/`, `.codex/` e `AGENTS.md` (regra 10 do `CLAUDE.md`: sem explicar). Não mexa em nenhum arquivo do app.
8. Responda em até 5 linhas: a versão nova, os comandos novos ou mudados (um por linha, com o que fazem em poucas palavras) e: "Para os comandos novos aparecerem, digite `/exit` e abra `claude` de novo" (no Codex: `/quit` e abra `codex` de novo).
