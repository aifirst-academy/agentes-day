# Instala os agentes do AI First Day na pasta onde o terminal está (Windows, PowerShell).
#   irm https://raw.githubusercontent.com/aifirst-academy/agentes-day/main/instalar.ps1 | iex
# Não precisa de Git nem de Node. O que é dos agentes é trocado; o que é seu (CLAUDE.md,
# settings.json, AGENTS.md, .codex\config.toml) nunca é sobrescrito.
$ErrorActionPreference = 'Stop'
$aqui = (Get-Location).Path

if ($aqui -eq $HOME -or $aqui -eq [System.IO.Path]::GetPathRoot($aqui)) {
  Write-Host "Você está na pasta principal do computador. Crie uma pasta para o projeto, entre nela e rode de novo:"
  Write-Host "  mkdir meu-projeto; cd meu-projeto"
  return
}

$tmp = Join-Path ([System.IO.Path]::GetTempPath()) ("agentes-day-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $tmp | Out-Null
try {
  Write-Host "Baixando os agentes do AI First Day..."
  $zip = Join-Path $tmp 'agentes.zip'
  Invoke-WebRequest -UseBasicParsing -Uri 'https://codeload.github.com/aifirst-academy/agentes-day/zip/refs/heads/main' -OutFile $zip
  Expand-Archive -Path $zip -DestinationPath $tmp -Force
  $src = Join-Path $tmp 'agentes-day-main'

  function Copiar($rel) {
    $destino = Join-Path $aqui $rel
    New-Item -ItemType Directory -Force -Path (Split-Path $destino) | Out-Null
    Copy-Item -LiteralPath (Join-Path $src $rel) -Destination $destino -Force
  }

  # dos agentes: sempre a versão nova
  foreach ($pasta in '.claude/commands/aifa', '.claude/hooks', '.claude/aifa-comum', '.agents/skills') {
    $base = Join-Path $src $pasta
    Get-ChildItem -LiteralPath $base -Recurse -File -Force | ForEach-Object {
      Copiar ($_.FullName.Substring($src.Length + 1))
    }
  }
  # seus: só se ainda não existem
  foreach ($f in '.claude/CLAUDE.md', '.claude/settings.json', '.codex/config.toml') {
    if (-not (Test-Path (Join-Path $aqui $f))) { Copiar $f }
  }
  $agents = Join-Path $aqui 'AGENTS.md'
  if (-not (Test-Path $agents)) { Copiar 'AGENTS.md' }
  elseif (-not (Select-String -Path $agents -Pattern 'aifa:inicio' -Quiet)) {
    Add-Content -Path $agents -Value ("`r`n" + (Get-Content -Raw (Join-Path $src 'AGENTS.md')))
  }
} finally {
  Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
}

if (Get-Command node -ErrorAction SilentlyContinue) {
  node .claude/aifa-comum/instalar.mjs
} else {
  Write-Host ""
  Write-Host "✓ Agentes do AI First Day instalados nesta pasta."
  Write-Host ""
  Write-Host "Agora é só abrir e digitar o primeiro comando:"
  Write-Host "  Claude Code:  claude   e depois   /aifa:setup"
  Write-Host '  Codex:        codex    responda "Trust and continue" e depois   $aifa-setup'
  Write-Host ""
  Write-Host "(O /aifa:setup instala o que faltar no computador.)"
}
