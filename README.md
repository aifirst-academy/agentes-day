# Agentes do AI First Day

Os comandos e as travas que o agente usa para construir um sistema do zero com quem nunca programou. Funciona no **Claude Code** (comandos `/aifa:`) e no **Codex** (skills `$aifa-`). Não tem nenhum código de app aqui: o app nasce na sua pasta, ao vivo, pedido por pedido.

O que vem aqui:
- `.claude/`: os comandos originais (`.claude/commands/aifa/`), as regras (`.claude/CLAUDE.md`) e as travas (`.claude/settings.json` + `.claude/hooks/travas.mjs`), do Claude Code;
- `.agents/skills/aifa-*/`: uma skill do Codex para cada comando, que lê o comando original (geradas por `.claude/aifa-comum/instalar.mjs`);
- `AGENTS.md`: as regras e as travas para o Codex, que lê este arquivo (e não o `CLAUDE.md`);
- `.codex/config.toml`: liga o "Approve for me" do Codex neste projeto. O sandbox do Codex deixa `.git` e `.agents/` só para leitura; sem isso ele não consegue salvar os pontos de retorno.

## Instalar no Claude Code

1. Crie uma pasta vazia para o seu projeto (ex.: `meu-crm`) e abra o terminal dentro dela.
2. Rode `claude` e responda **Yes, proceed**.
3. Cole este pedido:

```
Instale os agentes do AI First Day nesta pasta: baixe https://github.com/aifirst-academy/agentes-day e copie para cá as pastas .claude, .agents e .codex e o arquivo AGENTS.md, sem apagar nada que já exista aqui (se já existir um AGENTS.md, junte os dois). Depois me diga para sair (/exit) e abrir o claude de novo.
```

4. Ele vai pedir licença para gravar na pasta `.claude`: responda **Yes**.
5. Saia (`/exit`), abra `claude` de novo e digite `/aifa:setup`.

## Instalar no Codex

1. Crie uma pasta vazia para o seu projeto e abra o terminal dentro dela.
2. Rode `codex` e escolha **Trust and continue**.
3. Digite `/permissions` e escolha **Approve for me** (só nesta primeira vez: o sandbox do Codex não deixa gravar a pasta `.agents` sem isso; depois o `.codex/config.toml` do projeto liga sozinho).
4. Cole este pedido:

```
Instale os agentes do AI First Day nesta pasta: baixe https://github.com/aifirst-academy/agentes-day e copie para cá as pastas .claude, .agents e .codex e o arquivo AGENTS.md, sem apagar nada que já exista aqui (se já existir um AGENTS.md, junte os dois). Não instale nada fora desta pasta (nada em ~/.codex nem em ~/.agents). Se o Node estiver instalado, rode node .claude/aifa-comum/instalar.mjs e me mostre o resultado; se não estiver, diga que a conferência fica para o $aifa-setup.
```

5. Saia (`/quit`), abra `codex` de novo nesta pasta e digite **`$aifa-setup`** (com cifrão: no Codex a skill se chama com `$`, não com `/`). Digitar só `$` mostra a lista; `/skills` também.

As skills ficam **dentro do projeto**, em `.agents/skills/`, que é onde o Codex procura as skills de um projeto (da pasta onde você abriu o `codex` até a raiz do repositório). Não precisa de atalho em `~/.codex/skills`: se tiver `aifa-*` lá de uma instalação antiga, apague, porque eles aparecem em todos os projetos.

**Pontos de retorno no Codex:** o sandbox dele deixa `.git` só para leitura. O `.codex/config.toml` liga o revisor automático ("Approve for me"), que deixa salvar os pontos de retorno e ainda barra o que for arriscado. Ele só vale com a pasta confiável (**Trust and continue**). Se aparecer "Operation not permitted", digite `/permissions` e escolha **Approve for me**.

**As travas no Codex:** o bloqueio automático é um hook do Claude Code (`.claude/settings.json`), que o Codex não carrega. No Codex as travas valem como regra escrita no `AGENTS.md`: o agente é instruído a segui-las, mas nada é barrado sozinho.

### Instalar à mão

```bash
git clone --depth 1 https://github.com/aifirst-academy/agentes-day /tmp/agentes-day
cp -R /tmp/agentes-day/.claude /tmp/agentes-day/.agents /tmp/agentes-day/.codex .
cp -n /tmp/agentes-day/AGENTS.md .          # se já tiver um AGENTS.md, o instalador junta
node .claude/aifa-comum/instalar.mjs        # refaz as skills do Codex e confere tudo
```

O instalador responde em duas partes, que são coisas diferentes: **arquivos instalados** (comandos, skills, `AGENTS.md`, caminhos e links) e **skill reconhecida pelo Codex** (pergunta ao próprio Codex desta máquina quais skills ele vê nesta pasta; sem o Codex instalado, essa parte fica "não conferido").

## A ordem

| Passo | Claude Code | Codex |
|---|---|---|
| Preparar o computador: confere e instala o que faltar (Node, Git) | `/aifa:setup` | `$aifa-setup` |
| Preparar o projeto: o que é e a regra de ouro | `/aifa:comecar` | `$aifa-comecar` |
| Planejar com o seu negócio | `/aifa:planejar <o que você quer>` | `$aifa-planejar <o que você quer>` |
| Desenhar as telas do plano (computador e celular) | `/aifa:design` | `$aifa-design` (monta o pedido para claude.ai › Artifacts › Design) |
| Construir, uma tarefa por vez | `/aifa:implementar <o que você quer>` | `$aifa-implementar <o que você quer>` |
| Abrir o app no computador e no celular | `/aifa:local` | `$aifa-local` |
| Atualizar os agentes (sem perder o que é seu) | `/aifa:update` | `$aifa-update` |
| Voltar a um ponto que funcionava | `/aifa:reiniciar` | `$aifa-reiniciar` |
| Algo quebrou | `/aifa:quebrou <o que aconteceu>` | `$aifa-quebrou <o que aconteceu>` |
| A tela não mudou | `/aifa:nao-mudou` | `$aifa-nao-mudou` |
| Critérios e testes | `/aifa:criterios`, `/aifa:testes` | `$aifa-criterios`, `$aifa-testes` |
| Último dia: pôr o app no ar (prod) | `/aifa:last-day` | `$aifa-last-day` |
| Ver os ambientes; criar o dev quando outras pessoas precisarem testar antes dos clientes | `/aifa:ambiente`, `/aifa:ambiente dev` | `$aifa-ambiente`, `$aifa-ambiente dev` |
| Publicar de novo (com dev: primeiro no dev) | `/aifa:publicar` | `$aifa-publicar` |

## O loop do /aifa:implementar

Entender → combinar o pronto → testar antes → construir → conferir → salvar → resumir. Toda tarefa termina com um resumo: **PRONTO**, **PAROU NO MEIO** ou **PRECISA DE VOCÊ**.

## As travas

O agente não apaga dados, não manda o código para fora (`git push`), não cria projeto por cima da pasta e não publica sem ponto de retorno e sem o teste que prova que uma conta não vê os dados da outra. No Claude Code isso é barrado sozinho; no Codex vale como regra do `AGENTS.md`, sem bloqueio automático.

---
AI First Academy · AI First Day
