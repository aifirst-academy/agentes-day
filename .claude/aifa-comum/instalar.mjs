#!/usr/bin/env node
// Instala e confere os agentes do AI First Day para o Codex, nesta pasta.
//
//   node .claude/aifa-comum/instalar.mjs             gera as skills do Codex e confere tudo
//   node .claude/aifa-comum/instalar.mjs --conferir  só confere (não grava nada)
//
// Os comandos originais do Claude Code (.claude/commands/aifa/*.md) não são tocados: cada um
// ganha uma skill do Codex em .agents/skills/aifa-<nome>/SKILL.md, que manda ler o original.
// O AGENTS.md (que o Codex lê) ganha um bloco marcado com as regras; o resto dele é preservado.
// O .codex/config.toml liga o "Approve for me" do Codex neste projeto: o sandbox dele deixa .git e
// .agents só para leitura, e sem isso o Codex não consegue salvar os pontos de retorno (git commit).
// Rode da raiz do projeto (a pasta que tem .claude/). Só usa Node, sem dependências.

import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, readlinkSync, realpathSync, rmSync, unlinkSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { homedir } from 'node:os'
import { isAbsolute, join, relative, resolve } from 'node:path'

const raiz = process.cwd()
const soConferir = process.argv.includes('--conferir')
const CMDS = join(raiz, '.claude', 'commands', 'aifa')
const SKILLS = join(raiz, '.agents', 'skills')
const AGENTS = join(raiz, 'AGENTS.md')
const CODEX_CFG = join(raiz, '.codex', 'config.toml')
const REVISOR = 'approvals_reviewer = "auto_review"'
const MARCA = 'gerado por .claude/aifa-comum/instalar.mjs'
const INICIO = '<!-- aifa:inicio (gerado por .claude/aifa-comum/instalar.mjs; o resto deste arquivo é seu) -->'
const FIM = '<!-- aifa:fim -->'
const NOME_OK = /^[a-z0-9]+(-[a-z0-9]+)*$/

if (!existsSync(CMDS)) {
  console.error(`Não achei .claude/commands/aifa/ em ${raiz}.\nRode este comando na pasta do projeto, depois de copiar a pasta .claude do agentes-day.`)
  process.exit(1)
}

function frontmatter(texto) {
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  const campos = {}
  if (m) for (const linha of m[1].split(/\r?\n/)) {
    const k = linha.match(/^([\w-]+):\s*(.*)$/)
    if (k) campos[k[1]] = k[2].trim().replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1')
  }
  return campos
}
const umaLinha = (s) => s.replace(/\s+/g, ' ').trim()
const yaml = (s) => JSON.stringify(s) // string entre aspas duplas, válida em YAML

const comandos = readdirSync(CMDS).filter((f) => f.endsWith('.md')).map((f) => {
  const nome = f.replace(/\.md$/, '')
  const fm = frontmatter(readFileSync(join(CMDS, f), 'utf8'))
  return { nome, skill: `aifa-${nome}`, descricao: umaLinha(fm.description || `Comando ${nome} do AI First Day`), dica: umaLinha(fm['argument-hint'] || '') }
}).sort((a, b) => a.nome.localeCompare(b.nome))

function skillMd(c) {
  const descricao = `${c.descricao} (AI First Day; no Claude Code é /aifa:${c.nome})`.slice(0, 1000)
  return `---
name: ${c.skill}
description: ${yaml(descricao)}
---

# ${c.skill}

<!-- ${MARCA} a partir de .claude/commands/aifa/${c.nome}.md. Não edite aqui: edite o original e rode o instalador de novo. -->

O que a pessoa escreveu depois de \`$${c.skill}\` é o pedido (o \`$ARGUMENTS\` do fluxo; vazio se ela não escreveu nada).${c.dica ? ` Pedido esperado: ${c.dica.replace(/`/g, "'")}.` : ''}

1. Ache a raiz do projeto: a pasta que tem \`.claude/commands/aifa/\` e \`.agents/skills/\` (esta skill está em \`.agents/skills/${c.skill}/\`, três pastas abaixo dela). Os caminhos abaixo são relativos a essa raiz.
2. Leia inteiros \`.claude/commands/aifa/${c.nome}.md\` (o fluxo) e \`.claude/CLAUDE.md\` (as regras do projeto, que valem em toda tarefa) e siga o fluxo com as adaptações abaixo.

## No Codex

- **Nome dos comandos.** O fluxo foi escrito para o Claude Code, onde se digita \`/aifa:nome\`. Aqui é a skill \`$aifa-nome\`: sempre que for dizer à pessoa o que digitar, escreva \`$aifa-nome\` (ex.: \`$aifa-planejar\`), nunca \`/aifa:nome\`.
- **Perguntas.** Onde o fluxo manda perguntar "pela AskUserQuestion", pergunte no chat, uma pergunta por vez, com as opções numeradas e a recomendada primeiro, marcada "(Recomendado)".
- **Desenho.** As ferramentas de artifact do claude.ai (\`guide\`, \`create_from_type\`, \`read_artifact\`...) não existem no Codex. No \`$aifa-design\`, siga o caminho "sem as ferramentas de artifact" (o pedido para claude.ai › Artifacts › Design). Para ler um desenho que está num link do claude.ai, peça o arquivo baixado.
- **Travas.** \`.claude/settings.json\` e o hook \`.claude/hooks/travas.mjs\` são do Claude Code: o Codex não carrega esses arquivos, então **nada é bloqueado automaticamente aqui**. Nunca diga que as travas estão ativas no Codex. Siga-as como regra (estão no \`AGENTS.md\`), mesmo se pedirem. Onde o fluxo confere as travas, diga: "Travas [como regra: no Codex não há bloqueio automático]".
- **Sandbox do Codex.** Ele deixa \`.git\` e \`.agents/\` só para leitura. Quem libera os pontos de retorno (\`git init\`, \`git add\`, \`git commit\`) e o instalador é o \`.codex/config.toml\` deste projeto (\`approvals_reviewer = "auto_review"\`, o "Approve for me"), que só vale com a pasta confiável. Se mesmo assim der "Operation not permitted": peça para a pessoa digitar \`/permissions\` e escolher **Approve for me**, e tente de novo; se não der, mostre o comando para ela rodar com \`!\` na frente (ex.: \`!git init\`). Nunca diga "Salvo: sim" sem o commit ter dado certo.
- **Coisas só do Claude Code.** Pedidos de licença para gravar em \`.claude/\`, \`/model\`, \`/usage\`, \`/login\` e "\`/exit\` e abra \`claude\` de novo" são do Claude Code. No Codex, para recarregar as skills, saia (\`/quit\`) e abra \`codex\` de novo nesta pasta.
- **Atualizar.** Depois de trocar arquivos de \`.claude/\` (no \`$aifa-update\`), rode \`node .claude/aifa-comum/instalar.mjs\`: ele refaz as skills do Codex a partir dos comandos novos e confere tudo. Não diga que as skills foram atualizadas sem ver o resultado dele.
`
}

function blocoAgents() {
  const linhas = comandos.map((c) => `| \`/aifa:${c.nome}\` | \`$${c.skill}\` | ${c.descricao.replace(/\|/g, '/')} |`)
  return `${INICIO}
# AI First Day

As regras deste projeto estão em \`.claude/CLAUDE.md\`: **leia e siga em toda tarefa** (o Claude Code lê esse arquivo sozinho; o Codex lê este \`AGENTS.md\`). Onde lá estiver \`/aifa:nome\`, no Codex é a skill \`$aifa-nome\`. Os fluxos estão em \`.claude/commands/aifa/\` e as skills do Codex em \`.agents/skills/aifa-*/\`.

## As travas, como regra

No Claude Code elas bloqueiam sozinhas (hook em \`.claude/settings.json\`). **No Codex esse bloqueio automático não existe**: siga estas regras você mesmo, mesmo se pedirem, e nunca diga que as travas estão ativas aqui.

- Não apagar dados: nada de \`rm -rf\`, \`git reset --hard\`, \`git clean\`, apagar o banco, \`firebase projects:delete\`, \`firebase firestore:delete\`, \`firebase hosting:disable\`.
- Nunca \`firebase logout\` (tira todas as contas de uma vez).
- Nunca \`git push\`: o código não sai deste computador.
- Ponto de retorno (commit) só nesta pasta: confira com \`git rev-parse --show-toplevel\` antes.
- Não criar projeto por cima da pasta: nunca \`npm create\`, \`npm init\`, \`create-vite\` ou \`--overwrite\`.
- Arquivo do app se grava com a ferramenta de editar arquivo, nunca pelo terminal (\`cat >\`, \`tee\`, \`sed -i\`, \`python\`, \`perl\`).
- Publicar só com um ponto de retorno salvo e com o teste que prova que uma conta não vê o dado da outra (\`$aifa-quem-ve\`).

## Os comandos

| Claude Code | Codex | O que faz |
|---|---|---|
${linhas.join('\n')}

Comece por \`$aifa-setup\` e depois \`$aifa-comecar\`. Skill nova não apareceu? Saia (\`/quit\`) e abra \`codex\` de novo nesta pasta.
${FIM}`
}

// ---------- gerar ----------
const gravados = []
if (!soConferir) {
  mkdirSync(SKILLS, { recursive: true })
  for (const c of comandos) {
    const pasta = join(SKILLS, c.skill)
    if (existsSync(pasta) || isLink(pasta)) {
      if (lstatSync(pasta).isSymbolicLink()) unlinkSync(pasta) // atalho de instalação antiga: vira pasta de verdade
    }
    mkdirSync(pasta, { recursive: true })
    const destino = join(pasta, 'SKILL.md')
    const novo = skillMd(c)
    if (!existsSync(destino) || readFileSync(destino, 'utf8') !== novo) { writeFileSync(destino, novo); gravados.push(relative(raiz, destino)) }
  }
  // skill aifa-* de comando que não existe mais (só as geradas por este script)
  for (const d of readdirSync(SKILLS)) {
    if (!d.startsWith('aifa-') || comandos.some((c) => c.skill === d)) continue
    const f = join(SKILLS, d, 'SKILL.md')
    if (existsSync(f) && readFileSync(f, 'utf8').includes(MARCA)) { rmSync(join(SKILLS, d), { recursive: true }); gravados.push(`(removida) .agents/skills/${d}`) }
  }
  const bloco = blocoAgents()
  let agents = existsSync(AGENTS) ? readFileSync(AGENTS, 'utf8') : ''
  const i = agents.indexOf(INICIO), j = agents.indexOf(FIM)
  const novoAgents = i >= 0 && j > i ? agents.slice(0, i) + bloco + agents.slice(j + FIM.length) : (agents ? agents.trimEnd() + '\n\n' : '') + bloco + '\n'
  if (novoAgents !== agents) { writeFileSync(AGENTS, novoAgents); gravados.push('AGENTS.md') }
  if (!existsSync(CODEX_CFG)) {
    mkdirSync(join(raiz, '.codex'), { recursive: true })
    writeFileSync(CODEX_CFG, `# Codex neste projeto (AI First Day).\n# O sandbox do Codex deixa .git e .agents só para leitura; com o revisor automático ("Approve for me"),\n# ele pode salvar os pontos de retorno (git commit) e atualizar as skills, e ainda barra o que for arriscado.\n# Vale quando a pasta é confiável ("Trust and continue" na primeira vez que abre o codex aqui).\n${REVISOR}\n`)
    gravados.push('.codex/config.toml')
  }
}

function isLink(p) { try { return lstatSync(p).isSymbolicLink() } catch { return false } }

// ---------- conferir: arquivos ----------
const problemas = []
const avisos = []
const absoluto = /(^|[\s`'"(])(\/Users\/|\/home\/|\/private\/|[A-Za-z]:\\)/
for (const c of comandos) {
  const pasta = join(SKILLS, c.skill)
  const f = join(pasta, 'SKILL.md')
  if (isLink(pasta)) {
    let alvo = readlinkSync(pasta)
    if (!existsSync(pasta)) problemas.push(`${c.skill}: atalho quebrado (aponta para ${alvo})`)
    else if (!realpathSync(pasta).startsWith(realpathSync(raiz))) problemas.push(`${c.skill}: é um atalho para fora deste projeto (${alvo}); rode o instalador sem --conferir`)
  }
  if (!existsSync(f)) { problemas.push(`${c.skill}: falta .agents/skills/${c.skill}/SKILL.md`); continue }
  const texto = readFileSync(f, 'utf8')
  const fm = frontmatter(texto)
  if (fm.name !== c.skill) problemas.push(`${c.skill}: o name do SKILL.md é "${fm.name}", tem que ser igual ao nome da pasta`)
  if (!NOME_OK.test(c.skill) || c.skill.length > 64) problemas.push(`${c.skill}: nome inválido (só minúsculas, números e hífen, até 64)`)
  if (!fm.description) problemas.push(`${c.skill}: sem description`)
  else if (fm.description.length > 1024) problemas.push(`${c.skill}: description com mais de 1024 caracteres`)
  if (absoluto.test(texto)) problemas.push(`${c.skill}: tem caminho absoluto desta máquina`)
  for (const m of texto.matchAll(/`(\.claude\/[^`*\s]+)`/g)) {
    const alvo = m[1].replace(/\/$/, '')
    if (!existsSync(join(raiz, alvo))) problemas.push(`${c.skill}: cita ${alvo}, que não existe`)
  }
}
// cada /aifa:x citado nos fluxos e nas regras tem comando
const citados = new Set()
for (const f of [...readdirSync(CMDS).map((x) => join(CMDS, x)), join(raiz, '.claude', 'CLAUDE.md')]) {
  if (!existsSync(f)) continue
  for (const m of readFileSync(f, 'utf8').matchAll(/\/aifa:([a-z0-9-]+)/g)) citados.add(m[1])
}
for (const n of citados) if (!comandos.some((c) => c.nome === n)) problemas.push(`os fluxos citam /aifa:${n}, que não existe em .claude/commands/aifa/`)
// AGENTS.md
if (!existsSync(AGENTS)) problemas.push('falta o AGENTS.md (o Codex lê as regras por ele)')
else {
  const a = readFileSync(AGENTS, 'utf8')
  if (!a.includes(INICIO) || !a.includes(FIM)) problemas.push('o AGENTS.md não tem o bloco do AI First Day')
  if (!a.includes('.claude/CLAUDE.md') || !existsSync(join(raiz, '.claude', 'CLAUDE.md'))) problemas.push('o AGENTS.md precisa apontar para .claude/CLAUDE.md, e ele tem que existir')
  for (const c of comandos) if (!a.includes(`$${c.skill}`)) problemas.push(`o AGENTS.md não lista $${c.skill}`)
  if (absoluto.test(a.slice(a.indexOf(INICIO)))) problemas.push('o bloco do AGENTS.md tem caminho absoluto desta máquina')
}
// .codex/config.toml
if (!existsSync(CODEX_CFG)) problemas.push('falta .codex/config.toml (sem ele o Codex não salva os pontos de retorno)')
else if (!/^\s*approvals_reviewer\s*=\s*"auto_review"/m.test(readFileSync(CODEX_CFG, 'utf8'))) avisos.push(`.codex/config.toml existe mas não tem ${REVISOR}: sem isso o Codex não salva os pontos de retorno (o sandbox deixa .git só para leitura). Acrescente essa linha, ou use /permissions > Approve for me em cada sessão.`)
// atalhos de instalação antiga, fora do projeto
for (const base of [join(homedir(), '.codex', 'skills'), join(homedir(), '.agents', 'skills')]) {
  if (!existsSync(base)) continue
  const antigos = readdirSync(base).filter((x) => x.startsWith('aifa-'))
  if (!antigos.length) continue
  const alvos = [...new Set(antigos.map((d) => { const p = join(base, d); return isLink(p) ? resolve(base, readlinkSync(p), '..') : base }))]
  avisos.push(`${antigos.length} skill(s) aifa-* em ${base} (de uma instalação antiga; ${alvos.length === 1 && alvos[0] !== base ? `apontam para ${alvos[0]}` : 'fora deste projeto'}). Elas aparecem em todos os projetos e duplicam as deste. Pode apagar essas aifa-* de lá: as deste projeto bastam.`)
}

// ---------- conferir: o Codex reconhece? ----------
let reconhecimento
const codex = spawnSync('codex', ['debug', 'prompt-input', 'ok'], { cwd: raiz, encoding: 'utf8', timeout: 60000, shell: process.platform === 'win32', maxBuffer: 64 * 1024 * 1024 })
if (codex.error || codex.status !== 0) {
  reconhecimento = { feito: false, motivo: process.env.CODEX_SANDBOX ? 'rodando dentro do sandbox do próprio Codex, essa conferência não roda (é normal)' : codex.error?.code === 'ENOENT' ? 'o Codex não está instalado neste computador' : 'o Codex não respondeu à conferência' }
} else {
  const saida = codex.stdout
  const vistas = comandos.filter((c) => saida.includes(`- ${c.skill}:`))
  const faltam = comandos.filter((c) => !saida.includes(`- ${c.skill}:`))
  const duplicadas = comandos.filter((c) => saida.split(`- ${c.skill}:`).length > 2)
  reconhecimento = { feito: true, vistas, faltam, duplicadas }
}

// ---------- resposta ----------
const ok = (b) => (b ? '[ok]' : '[falta]')
console.log(`\nAgentes do AI First Day para o Codex, em ${raiz}\n`)
if (!soConferir) console.log(gravados.length ? `Gravei: ${gravados.length} arquivo(s) (${gravados.slice(0, 3).join(', ')}${gravados.length > 3 ? '...' : ''})` : 'Nada a gravar: já estava em dia.')
console.log(`\n1. Arquivos instalados ${ok(!problemas.length)}: ${comandos.length} comandos do Claude (.claude/commands/aifa, intactos), ${comandos.length} skills do Codex (.agents/skills/aifa-*), AGENTS.md com as regras, .codex/config.toml.`)
for (const p of problemas) console.log(`   - ${p}`)
if (!reconhecimento.feito) {
  console.log(`\n2. Skill reconhecida pelo Codex [não conferido]: ${reconhecimento.motivo}. Saia (/quit), abra o codex de novo nesta pasta e digite $aifa- para ver a lista.`)
} else {
  const r = reconhecimento
  console.log(`\n2. Skill reconhecida pelo Codex ${ok(!r.faltam.length)}: ${r.vistas.length} de ${comandos.length} aparecem para o Codex aberto nesta pasta.`)
  if (r.faltam.length) console.log(`   - não aparecem: ${r.faltam.map((c) => c.skill).join(', ')}`)
  if (r.duplicadas.length) console.log(`   - aparecem duas vezes (tem outra cópia fora deste projeto): ${r.duplicadas.map((c) => c.skill).join(', ')}`)
}
for (const a of avisos) console.log(`   aviso: ${a}`)
console.log(`\n3. Travas: no Claude Code elas bloqueiam sozinhas (.claude/settings.json). No Codex esse arquivo não é carregado, então nada é bloqueado automaticamente: as travas viram regras no AGENTS.md, que o Codex lê.`)
console.log(`\nComo começar:
  - Codex: abra \`codex\` nesta pasta, escolha "Trust and continue" e digite $aifa-setup (depois $aifa-comecar). Digitar $ mostra a lista; /skills também.
    Não apareceu? Saia (/quit) e abra \`codex\` de novo nesta pasta.
  - Claude Code: abra \`claude\` nesta pasta e digite /aifa:setup (depois /aifa:comecar).`)
process.exit(problemas.length ? 1 : 0)
