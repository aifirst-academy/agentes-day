---
description: Prepara o computador para construir - confere e instala o que faltar (Node, Git) e prepara a pasta
---
Quero deixar este computador pronto para construir o app nesta pasta. Confira cada item e **instale o que faltar**, explicando em português simples. Um item por vez, de cima para baixo, com [ok], [FALTA] ou [INSTALANDO].

1. **Sistema**: descubra se é Mac, Windows ou Linux. No Windows, enquanto o Git não estiver instalado, seus comandos rodam no PowerShell: use a sintaxe dele.
2. **Node** (`node --version`; precisa ser 20.19 ou mais novo). Se faltar ou for antigo, me diga em uma frase o que é ("o motor que roda o app no seu computador") e pergunte se instalo (recomende que sim):
   - Mac: descubra a versão LTS mais nova em https://nodejs.org/dist/index.json, baixe o instalador `.pkg` dela para a pasta Downloads e abra com `open`. Diga: "abriu o instalador: clique em Continuar até o fim e digite a senha do Mac quando ele pedir".
   - Windows: `winget install OpenJS.NodeJS.LTS` (se aparecer a pergunta do Windows, clique em Sim).
   - Linux: `curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -` e depois `sudo apt-get install -y nodejs`.
3. **Git** (`git --version`). Se faltar:
   - Mac: `xcode-select --install` e diga: "abriu uma janela: clique em Instalar e espere terminar".
   - Windows: o aluno NÃO instala nada à mão; você instala. Diga em uma frase o que é ("o cofre que guarda uma cópia de cada passo que funcionou"), peça o sim e rode no PowerShell `winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements` (se aparecer a pergunta do Windows, clique em Sim). Sem o Git, o Claude Code no Windows usa o PowerShell e as travas ainda não funcionam: por isso este passo não é opcional no Windows.
4. Se instalou alguma coisa, pare aqui e diga exatamente: "Feche este terminal, abra de novo nesta pasta, rode `claude` e digite `/aifa:setup` mais uma vez". Não siga sem isso: o terminal só enxerga o que foi instalado depois de reaberto.
5. **Claude Code**: `claude --version` (se você é o Codex, `codex --version`).
6. **A pasta**: `pwd` e `git rev-parse --show-toplevel`. Se esta pasta ainda não é um repositório, ou se o git aponta para OUTRA pasta, rode `git init` aqui e, se ainda não há nenhum commit, salve o primeiro só com os agentes (`git add .claude`, e também `.agents`, `.codex` e `AGENTS.md` se existirem; commit "Agentes do AI First Day"). Faça sem explicar git (regra 10 do `CLAUDE.md`): no relatório, este item é só "A pasta [ok]".
7. **As travas**: `node .claude/hooks/travas.mjs --lista`. Mostre só as que falam de apagar dados e de nada sair do computador; as de ponto de retorno e publicar ficam para a sexta.
8. **Desenho**: veja se você tem as ferramentas de artifact (`guide` e `create_from_type`). Não procure em pastas: é se elas estão na sua lista de ferramentas.
   - Tem: "Desenho [ok]: o `/aifa:design` desenha as telas e manda o link."
   - Não tem: "Desenho [ok, pelo site]: o `/aifa:design` monta o pedido, você desenha em claude.ai › Artifacts › Design e traz o arquivo baixado." Se o Claude Code não está entrando com uma conta do claude.ai (`/status`), diga para rodar `/login` com a conta do plano Pro.
9. **O app**: se já existe `package.json`, confira se as dependências estão instaladas (`npm ls --depth=0`; se faltar, `npm install`). Se não existe, diga que é normal: o app nasce no primeiro `/aifa:implementar`.
10. **Os agentes**: `node .claude/aifa-comum/instalar.mjs --conferir`. Ele confere os comandos, as skills do Codex e o `AGENTS.md`, e diz se o Codex reconhece as skills. Mostre uma linha: "Agentes [ok]", ou o que faltou. Se faltou arquivo, rode `node .claude/aifa-comum/instalar.mjs` (sem `--conferir`), que refaz e confere de novo.

Nunca instale nada sem a minha resposta. Termine com: "Tudo pronto. Próximo passo: `/aifa:comecar`" (ou o que ainda falta).
