---
description: Atualiza os agentes do AI First Day (comandos /aifa:, travas) para a versão mais nova, sem perder o que é seu
---
Quero atualizar os agentes desta pasta para a versão mais nova do GitHub, sem perder nada do meu projeto.

1. **Baixe a versão nova numa pasta temporária, FORA deste projeto** (nunca aqui dentro):
   - Mac/Linux: `git clone --depth 1 https://github.com/aifirst-academy/agentes-day "$(mktemp -d)/agentes-day"`
   - Windows (PowerShell): `git clone --depth 1 https://github.com/aifirst-academy/agentes-day "$env:TEMP\agentes-day-$(Get-Random)"`
   Anote a pasta e a versão (`git -C <pasta> log -1 --format=%h`). Se a versão for igual à de `.claude/aifa-comum/versao.txt`, diga "Já está na versão mais nova" e pare.
2. **Compare** `<pasta>/.claude` com o `.claude` daqui (`git diff --no-index --stat .claude <pasta>/.claude`) e separe o que mudou.
3. **Troque inteiros** (são dos agentes, não seus), com as ferramentas de arquivo, um por vez: tudo em `.claude/commands/aifa/`, `.claude/hooks/` e `.claude/aifa-comum/`. Arquivo novo entra; nenhum arquivo SEU fora dessas pastas é tocado.
4. **`.claude/settings.json`: junte, não troque.** Acrescente as permissões (`allow` e `deny`) e os hooks que a versão nova tem e esta não tem. Não tire nada que já está aqui.
5. **`.claude/CLAUDE.md`: nunca sobrescreva.** Ele tem coisas do seu projeto (a regra de ouro, o que o `/aifa:comecar` escreveu). Compare com o da versão nova e aplique só as regras e trechos que mudaram nos agentes, editando no lugar. Se um trecho mudou dos dois lados, mantenha o seu e me diga em uma linha o que a versão nova sugere.
6. Grave a versão nova em `.claude/aifa-comum/versao.txt` e salve um ponto de retorno só com `.claude/` (regra 10 do `CLAUDE.md`: sem explicar). Não mexa em nenhum arquivo do app.
7. Responda em até 5 linhas: a versão nova, os comandos novos ou mudados (um por linha, com o que fazem em poucas palavras) e: "Para os comandos novos aparecerem, digite `/exit` e abra `claude` de novo."
