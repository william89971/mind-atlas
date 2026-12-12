// This policy shares only the experiment descriptions, public results, and remaining credits.
function divergence(a, b) {
  return a.reduce((sum, p, i) => {
    const q = b[i];
    const overlap = Math.sqrt(p * q) + Math.sqrt((1 - p) * (1 - q));
    return sum - Math.log(overlap);
  }, 0);
}
export function act({ observation: o, legal }) {
  const ids = legal.map(action => typeof action === 'string' ? action : action.id);
  if (o.screen !== 'lab') return ids.find(id => id !== 'idle');
  const leader = o.posterior.indexOf(Math.max(...o.posterior));
  const file = 'file-' + leader;
  if (o.evidenceCount >= o.contrastsTarget && o.posterior[leader] >= o.target && ids.includes(file)) return file;
  const plans = ids.filter(id => id.startsWith('study-')).flatMap(id => {
    const [, i, size] = id.split('-');
    const { cost, rates } = o.studies[Number(i)];
    const extended = size === 'extended';
    const price = cost + Number(extended);
    const othersNeeded = Math.max(0, o.contrastsTarget - o.evidenceCount - 1);
    if (o.credits - price < othersNeeded) return [];
    let gain = 0;
    for (let a = 0; a < rates.length; a++) {
      for (let b = a + 1; b < rates.length; b++) {
        const weight = Math.max(.02, o.posterior[a] * o.posterior[b]);
        const separation = divergence(rates[a], rates[b]) * (extended ? 36 : 14);
        gain += weight * (1 - Math.exp(-separation));
      }
    }
    return [{ id, value: gain / Math.pow(price, .45) }];
  });
  plans.sort((a, b) => b.value - a.value);
  return plans[0]?.id ?? (ids.includes(file) ? file : ids.find(id => id !== 'idle'));
}
export function reset() {}
