import test from 'node:test'
import assert from 'node:assert/strict'
import { illustrate } from './review.mjs'
import { execFileSync } from 'node:child_process'

const base = {
  candidate: 'demo-A', kind: 'behavior', holds: [],
  check: { candidate: 'demo-A', result: 'pass' }
}
const run = change => illustrate({ ...base, ...change })
const pair = ['General', 'Security']

test('matching malformed identities cannot pass', () => {
  for (const candidate of [undefined, '', 2, ['demo-A'], 'real', 'demo-A\n']) {
    const result = run({ candidate, check: { candidate, result: 'pass' } })
    assert.equal(result.state, 'HOLD')
    assert.ok(result.reasons.includes('invalid candidate'))
  }
})

for (const [label, change, reason] of [
  ['missing', { check: null }, 'missing or unsuccessful check'],
  ['failed', { check: { candidate: 'demo-A', result: 'fail' } }, 'missing or unsuccessful check'],
  ['revision', { candidate: 'demo-B' }, 'stale check'],
  ['unknown history', { holds: undefined }, 'unknown hold history'],
  ['unclassified', { kind: 'other', exception: 'eligible' }, 'unknown risk']
]) {
  test(label, () => {
    const result = run(change)
    assert.equal(result.state, 'HOLD')
    assert.deepEqual(result.reasons, [reason])
    assert.deepEqual(result.reviewers, pair)
    if (label === 'unclassified') assert.equal(result.band, 'High')
  })
}

test('a successful rerun retains open issues without disclosing them', () => {
  const holds = Object.freeze(['private-example'])
  assert.deepEqual(run({ holds, candidate: 'demo-B' }).reasons, ['stale check', 'open hold'])
  const result = run({ holds, approved: true })
  assert.equal(result.state, 'HOLD')
  assert.deepEqual(result.reasons, ['open hold'])
  assert.ok(!JSON.stringify(result).includes(holds[0]))
})

test('only eligible copy gets the exception', () => {
  assert.deepEqual(run({ kind: 'copy', exception: 'eligible' }).reviewers, ['General'])
  assert.deepEqual(run({ kind: 'copy' }).reviewers, pair)
  assert.deepEqual(run({ exception: 'eligible' }).reviewers, pair)
  assert.deepEqual(run({ kind: 'migration' }).reviewers, [...pair, 'Database'])
})

test('sensitive work still needs both reviews, even with claimed approval', () => {
  for (const kind of ['policy', 'security', 'disclosure']) {
    assert.deepEqual(run({ kind, exception: 'eligible', approved: true, enforced: true }), {
      simulation: true, band: 'High', reviewers: pair, reasons: [], state: 'AWAITING REVIEW'
    })
  }
})

test('fixed demo ignores arguments and prints only simulation outcomes', () => {
  const lines = execFileSync(process.execPath, ['demo.mjs', 'ignored-marker'],
    { encoding: 'utf8' }).trim().split('\n')
  assert.equal(lines.length, 4)
  for (const line of lines) {
    assert.match(line, /^SYNTHETIC \| [^|]+ \| (HOLD|AWAITING REVIEW) \|/)
    assert.doesNotMatch(line, /ignored-marker|approved|enforced/i)
  }
})
