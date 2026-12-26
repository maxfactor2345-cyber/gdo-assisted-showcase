import { lstatSync, readdirSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const workflow = '.github/workflows/check.yml'
const expected = new Set([
  '.gitignore', workflow, 'LICENSE', 'README.md', 'SECURITY.md',
  'ARCHITECTURE.md', 'DECISIONS.md', 'REVIEW.md',
  'demo.mjs', 'review.mjs', 'review.test.mjs', 'guard.mjs'
])
const patterns = [
  /(?:\/Users\/|\/home\/|[A-Z]:\\Users\\)/i,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /(?:gh[pousr]_|github_pat_|sk-)[\w-]{16,}|AKIA[A-Z0-9]{16}/,
  /(?:password|secret|token)\s*[:=]\s*["']?[\w+/-]{8,}/i,
  /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i
]

function requireSafe(condition) {
  if (!condition) throw new Error()
}

function inspect(prefix = '') {
  for (const name of readdirSync(prefix || '.')) {
    const path = prefix + name
    const stat = lstatSync(path)
    if (stat.isDirectory()) {
      if (path === '.git' || path === '.tmp') continue
      requireSafe(path === '.github' || path === '.github/workflows')
      inspect(path + '/')
      continue
    }
    requireSafe(expected.delete(path) && stat.isFile() && stat.nlink === 1)
    requireSafe(stat.size > 0 && stat.size <= 32768)
    const bytes = readFileSync(path)
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    requireSafe(!text.includes('\0') && !patterns.some(pattern => pattern.test(text)))
    if (path === workflow) {
      const digest = createHash('sha256').update(bytes).digest('hex')
      requireSafe(digest === 'ffaea1169cf37d25e692c342459bec445e8e10a3b586bc6f44d5a50dba3503d8')
    }
  }
}

try {
  inspect()
  requireSafe(expected.size === 0)
  console.log('Payload checks passed')
} catch {
  console.error('Payload check failed. Inspect file list, links, text and workflow locally.')
  process.exitCode = 1
}
