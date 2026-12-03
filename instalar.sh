#!/bin/sh
# Instala os agentes do AI First Day na pasta onde o terminal está (Mac e Linux).
#   curl -fsSL https://raw.githubusercontent.com/aifirst-academy/agentes-day/main/instalar.sh | sh
# Não precisa de Git nem de Node. O que é dos agentes é trocado; o que é seu (CLAUDE.md,
# settings.json, AGENTS.md, .codex/config.toml) nunca é sobrescrito.
set -e

if [ "$(pwd)" = "$HOME" ] || [ "$(pwd)" = "/" ]; then
  echo "Você está na pasta principal do computador. Crie uma pasta para o projeto, entre nela e rode de novo:"
  echo "  mkdir meu-projeto && cd meu-projeto"
  exit 1
fi

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
echo "Baixando os agentes do AI First Day..."
curl -fsSL https://codeload.github.com/aifirst-academy/agentes-day/tar.gz/refs/heads/main | tar -xz -C "$TMP"
SRC="$TMP/agentes-day-main"

copiar() { mkdir -p "$(dirname "$1")"; cp "$SRC/$1" "$1"; }

# dos agentes: sempre a versão nova
for pasta in .claude/commands/aifa .claude/hooks .claude/aifa-comum .agents/skills; do
  (cd "$SRC" && find "$pasta" -type f) | while read -r f; do copiar "$f"; done
done
# seus: só se ainda não existem
for f in .claude/CLAUDE.md .claude/settings.json .codex/config.toml; do
  [ -e "$f" ] || copiar "$f"
done
if [ ! -e AGENTS.md ]; then
  copiar AGENTS.md
elif ! grep -q "aifa:inicio" AGENTS.md; then
  printf '\n' >> AGENTS.md && cat "$SRC/AGENTS.md" >> AGENTS.md
fi

if command -v node >/dev/null 2>&1; then
  node .claude/aifa-comum/instalar.mjs || true
else
  echo ""
  echo "✓ Agentes do AI First Day instalados nesta pasta."
  echo ""
  echo "Agora é só abrir e digitar o primeiro comando:"
  echo "  Claude Code:  claude   e depois   /aifa:setup"
  echo "  Codex:        codex    responda \"Trust and continue\" e depois   \$aifa-setup"
  echo ""
  echo "(O /aifa:setup instala o que faltar no computador.)"
fi
