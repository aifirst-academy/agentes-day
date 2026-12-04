// AS TRAVAS: o que o Claude não pode fazer neste projeto, nem se pedirem.
//
// Roda antes de cada comando de terminal do Claude (está ligado em .claude/settings.json, "hooks").
// Se o comando cair numa trava, ele é barrado e o Claude recebe o motivo em português.
//
// Saída de emergência: terminar o comando com   # assumo: <motivo de verdade>
// O comando passa, e o motivo fica anotado em .dono/assumidos.md (para ninguém passar por cima sem perceber).
//
//   node .claude/hooks/travas.mjs --lista     mostra as travas
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, realpathSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = process.env.CLAUDE_PROJECT_DIR || resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')

export const TRAVAS = [
  { id: 'apagar', nivel: 'trava', texto: 'apagar ou escrever direto no que seus clientes usam (apagar o banco, rm -rf, git reset --hard)' },
  { id: 'repo-de-fora', nivel: 'trava', texto: 'gravar o ponto de retorno (commit) em outro projeto que não seja esta pasta' },
  { id: 'sem-retorno', nivel: 'trava', texto: 'publicar sem um ponto de retorno salvo' },
  { id: 'sem-teste-vizinho', nivel: 'trava', texto: 'publicar sem o teste que prova que uma conta não vê o dado da outra' },
  { id: 'arquivo-pelo-terminal', nivel: 'trava', texto: 'gravar arquivo do app pelo terminal (cat >, echo >, tee, sed -i, script): arquivo se grava com a ferramenta de arquivo' },
  { id: 'push', nivel: 'trava', texto: 'mandar o código para fora do computador (git push)' },
  { id: 'gasto', nivel: 'aviso', texto: 'construir sem olhar o gasto do plano: confira com /usage antes de um pedido grande' },
]

function git(args) {
  const r = spawnSync('git', args, { cwd: RAIZ, encoding: 'utf8' })
  return { ok: r.status === 0, saida: (r.stdout ?? '').trim() }
}

const repositorioDestaPasta = () => {
  const topo = git(['rev-parse', '--show-toplevel'])
  return topo.ok && realpathSync(topo.saida) === realpathSync(RAIZ)
}

function temTesteDoVizinho() {
  const pasta = join(RAIZ, 'tests', 'e2e')
  if (!existsSync(pasta)) return false
  return readdirSync(pasta)
    .filter((f) => f.endsWith('.spec.js'))
    .some((f) => /outra conta|não vê|nao ve/i.test(readFileSync(join(pasta, f), 'utf8')))
}

// Devolve o motivo da trava, ou null se o comando pode rodar.
export function conferir(comando) {
  const c = comando.replace(/\s+/g, ' ')
  if (/\bfirestore:delete\b|\brm -(r?f|fr)\b|\bgit (reset --hard|clean)\b|localStorage\.clear\(/.test(c)) {
    return 'Trava: apagar dados. Este comando apaga coisa que não volta. A regra de ouro do projeto não deixa.'
  }
  if (/\bnpm (create|init)\b|create-vite|--overwrite\b/.test(c)) return 'Trava: criar projeto por cima da pasta. npm create, npm init e --overwrite esvaziam a pasta e apagam o .claude. Escreva os arquivos do app um por um e rode npm install.'
  if (gravaArquivoPeloTerminal(c)) return 'Trava: gravar arquivo pelo terminal. Arquivo do app se cria e se muda com a ferramenta de criar e editar arquivo, um por vez (regra 4 do CLAUDE.md); assim cada mudança aparece para o dono. Só o npm install escreve pelo terminal.'
  if (/\bgit push\b/.test(c)) return 'Trava: git push. O código não sai deste computador durante o curso.'
  if (/\bgit (commit|add)\b/.test(c) && !repositorioDestaPasta()) {
    const topo = git(['rev-parse', '--show-toplevel'])
    return topo.ok
      ? `Trava: ponto de retorno no lugar errado. Esta pasta está dentro de outro projeto do git (${topo.saida}); o commit iria para lá. Rode  git init  aqui dentro primeiro.`
      : 'Trava: esta pasta ainda não tem ponto de retorno (não é um repositório). Rode  git init  aqui dentro primeiro.'
  }
  const publicar = /\bnpm run (publicar|deploy)\b|\bfirebase(-tools)? deploy\b/.test(c) && !/--so-regras|--dry-run|--simular/.test(c)
  if (publicar) {
    if (!repositorioDestaPasta() || !git(['rev-parse', '--verify', 'HEAD']).ok) {
      return 'Trava: publicar sem ponto de retorno. Salve um ponto de retorno (commit) desta pasta antes de pôr no ar.'
    }
    if (!temTesteDoVizinho()) {
      return 'Trava: publicar sem o teste do vizinho. Falta um teste de tela (tests/e2e) provando que outra conta não vê os seus dados. Rode /aifa:quem-ve.'
    }
  }
  return null
}

// Redirecionar para arquivo (>, >>), heredoc, tee, edição no lugar (sed -i, perl -i) ou script de uma linha que grava.
// Não conta: > /dev/null, 2>&1, >&2, nem o que está entre aspas (ex.: mensagem de commit).
export function gravaArquivoPeloTerminal(c) {
  const semAspas = c.replace(/'[^']*'|"[^"]*"/g, "''")
  if (/(^|[^0-9&>])>>?\s*(?!&|\/dev\/null\b)[^\s|;&<>]+/.test(semAspas)) return true
  if (/\b(python3?|node|ruby|perl)\b[^|;&]*<</.test(c)) return true
  if (/(^|[|;&]\s*)tee\b/.test(semAspas)) return true
  if (/\bsed\s+(-[a-zA-Z]*i|--in-place)/.test(semAspas) || /\bperl\s+-[a-zA-Z]*i/.test(semAspas)) return true
  if (/\b(node|python3?|ruby)\s+(-e|-c|--eval)\b/.test(c) && /writeFile|appendFile|createWriteStream|open\([^)]*['"][wa]/.test(c)) return true
  return false
}

function assumido(comando) {
  const m = comando.match(/#\s*assumo:\s*(.{10,})$/m)
  return m ? m[1].trim() : null
}

// ------------------------------------------------------------ execução
if (process.argv.includes('--lista')) {
  console.log('\nO que eu não vou deixar acontecer neste projeto:\n')
  for (const t of TRAVAS) console.log(`  ${t.nivel === 'trava' ? '⛔' : '⚠️ '} ${t.texto}`)
  console.log('\nSaída de emergência: termine o comando com  # assumo: <motivo>  (o motivo fica em .dono/assumidos.md).\n')
  process.exit(0)
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  let entrada = ''
  try {
    entrada = readFileSync(0, 'utf8')
  } catch {}
  let comando = ''
  try {
    comando = JSON.parse(entrada)?.tool_input?.command ?? ''
  } catch {}
  if (!comando) process.exit(0)
  const motivo = conferir(comando)
  if (!motivo) process.exit(0)
  const porque = assumido(comando)
  if (porque) {
    mkdirSync(join(RAIZ, '.dono'), { recursive: true })
    appendFileSync(join(RAIZ, '.dono', 'assumidos.md'), `- ${new Date().toISOString().slice(0, 16)} | ${motivo.split('.')[0]} | ${porque} | \`${comando.split('\n')[0].slice(0, 120)}\`\n`)
    process.exit(0)
  }
  process.stderr.write(`${motivo}\nSe o dono decidiu passar por cima, ele precisa dizer o motivo: termine o comando com  # assumo: <motivo>.\n`)
  process.exit(2)
}
