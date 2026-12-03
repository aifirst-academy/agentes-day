# Agentes do AI First Day

Os comandos que fazem o Claude Code (ou o Codex) construir um sistema do zero com você, mesmo sem nunca ter programado. O app nasce na sua pasta, pedido por pedido.

## Instalar: peça para a IA

**1.** Crie uma pasta para o seu projeto (ex.: `meu-crm`), abra o terminal dentro dela e abra o seu agente:

| Você usa | Digite | Responda |
|---|---|---|
| Claude Code | `claude` | **Yes, I trust this folder** |
| Codex | `codex` | **Trust and continue**. Depois digite `/permissions` e escolha **Approve for me** (sem isso o Codex não consegue baixar nada) |

**2.** Cole este pedido:

```
Instale os agentes do AI First Day nesta pasta: rode a linha de instalação de https://github.com/aifirst-academy/agentes-day (no Mac ou Linux: curl -fsSL https://raw.githubusercontent.com/aifirst-academy/agentes-day/main/instalar.sh | sh; no Windows: irm https://raw.githubusercontent.com/aifirst-academy/agentes-day/main/instalar.ps1 | iex) e me diga o que fazer depois.
```

Se ele pedir licença para rodar, aprove.

**3.** Feche e abra o agente de novo nesta pasta (`/exit` no Claude Code, `/quit` no Codex) e digite o primeiro comando:

- Claude Code: **`/aifa:setup`**
- Codex: **`$aifa-setup`** (no Codex os comandos começam com `$`)

O setup confere o computador e instala o que faltar.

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

## Para quem quer saber como funciona

- **Instalar sem a IA:** dentro da pasta do projeto, rode no terminal a linha do pedido acima (`curl ... | sh` no Mac/Linux, `irm ... | iex` no Windows). É o que a IA roda por você.
- **O que a instalação põe na pasta:** `.claude/` (os comandos originais, as regras em `.claude/CLAUDE.md` e as travas do Claude Code), `.agents/skills/aifa-*/` (uma skill do Codex para cada comando, que lê o comando original), `AGENTS.md` (as regras para o Codex, que lê este arquivo e não o `CLAUDE.md`) e `.codex/config.toml`. Rodar a linha de novo atualiza os comandos e nunca sobrescreve o que é seu (`CLAUDE.md`, `settings.json`, `AGENTS.md`, `.codex/config.toml`). Não precisa de Git nem de Node para instalar.
- **Conferência:** com Node instalado, a linha roda `node .claude/aifa-comum/instalar.mjs`, que refaz as skills do Codex e confere tudo: os arquivos (comandos, skills, caminhos, links) e, à parte, se o Codex desta máquina enxerga as skills. Dá para rodar de novo a qualquer hora; `--conferir` só confere. O `/aifa:setup` também roda.
- **Pontos de retorno no Codex:** o sandbox do Codex deixa `.git` e `.agents/` só para leitura. O `.codex/config.toml` liga o revisor automático do Codex ("Approve for me"), que deixa salvar os pontos de retorno e ainda barra o que for arriscado. Só vale com a pasta marcada como confiável (Trust and continue). Se aparecer "Operation not permitted", digite `/permissions` e escolha **Approve for me**.
- **As travas no Codex:** o bloqueio automático é um hook do Claude Code (`.claude/settings.json`), que o Codex não carrega. No Codex as travas valem como regra escrita no `AGENTS.md`: o agente segue, mas nada é barrado sozinho.
- **Skills `aifa-*` em `~/.codex/skills`** de uma instalação antiga aparecem em todos os projetos e duplicam as do projeto: pode apagar.

---
AI First Academy · AI First Day
