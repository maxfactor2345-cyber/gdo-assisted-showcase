// A closed vocabulary for fictional examples. No real identity or authority.
const pair = ['General', 'Security']

function route(kind, exception) {
  if (kind === 'copy' && exception === 'eligible') return ['Lightweight', ['General']]
  if (kind === 'copy' || kind === 'behavior') return ['Standard', [...pair]]
  if (kind === 'migration') return ['High', [...pair, 'Database']]
  if (['policy', 'security', 'disclosure'].includes(kind)) return ['High', [...pair]]
  return ['High', [...pair], 'unknown risk']
}

export function illustrate(sample) {
  const { candidate, kind, exception, check, holds } = sample ?? {}
  const [band, reviewers, uncertainty] = route(kind, exception)
  const reasons = []
  if (uncertainty) reasons.push(uncertainty)
  if (typeof candidate !== 'string' || !/^demo-[A-Z]$/.test(candidate)) {
    reasons.push('invalid candidate')
  }
  if (check?.result !== 'pass') reasons.push('missing or unsuccessful check')
  else if (check.candidate !== candidate) reasons.push('stale check')

  if (!Array.isArray(holds)) reasons.push('unknown hold history')
  else if (holds.length) reasons.push('open hold')

  return {
    simulation: true, band, reviewers, reasons,
    state: reasons.length ? 'HOLD' : 'AWAITING REVIEW'
  }
}
