import { illustrate } from './review.mjs'

const original = {
  candidate: 'demo-A', kind: 'policy', holds: [],
  check: { candidate: 'demo-A', result: 'pass' }
}
const revision = { ...original, candidate: 'demo-B' }
const retested = { ...revision, check: { candidate: 'demo-B', result: 'pass' } }

for (const [label, example] of [
  ['A', original],
  ['B with A evidence', revision],
  ['B retested with a blocker', { ...retested, holds: ['demo-issue'] }],
  ['B with unclear scope', { ...retested, kind: '?' }]
]) {
  const { state, reasons, band, reviewers } = illustrate(example)
  console.log(['SYNTHETIC', label, state, reasons.join(', ') || 'checks match',
    band, reviewers.join(' + ')].join(' | '))
}
