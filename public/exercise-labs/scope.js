export const sample = {
  policy: {start:60,end:600,assets:['LAB-A','LAB-B'],excluded:['LAB-B'],
    activities:['Review logs','Replay fixture'],ticket:'EX-42'},
  plan: [
    {id:'P1', asset:'LAB-A', activity:'Review logs', at:60, ticket:'EX-42'},
    {id:'P2', asset:'LAB-B', activity:'Replay fixture', at:80, ticket:'EX-42'},
    {id:'P3', asset:'LAB-A', activity:'Review logs', at:600, ticket:'EX-42'},
    {id:'P4', asset:'LAB-A', activity:'Replay fixture', at:250, ticket:'EX-41'}
  ]
}

const valid = s => typeof s === 'string' && s.trim().length > 0
const time = n => Number.isSafeInteger(n) && n >= 0

export function review({policy:p, plan}, stopped) {
  if (!p || !time(p.start) || !time(p.end) || p.end <= p.start ||
      !valid(p.ticket) || typeof stopped !== 'boolean' ||
      ![p.assets,p.excluded,p.activities].every(a => Array.isArray(a) && a.every(valid)))
    throw Error('Invalid policy. Check time bounds, ticket and lists.')
  if (!Array.isArray(plan) || !plan.length || plan.length > 1000)
    throw Error('Supply 1 to 1,000 planned activities.')
  const seen = new Set()
  const rows = plan.map(item => {
    if (![item?.id,item?.asset,item?.activity].every(valid) || seen.has(item.id) || !time(item.at))
      throw Error('Check unique IDs, asset, activity and nonnegative integer times.')
    seen.add(item.id)
    const reasons = []
    if (stopped) reasons.push('Stop declared')
    if (p.excluded.includes(item.asset)) reasons.push('Excluded asset')
    else if (!p.assets.includes(item.asset)) reasons.push('Unlisted asset')
    if (!p.activities.includes(item.activity)) reasons.push('Unlisted activity')
    if (item.at < p.start || item.at >= p.end) reasons.push('Outside window')
    if (item.ticket !== p.ticket) reasons.push('Ticket mismatch')
    return {id:item.id,label:item.activity,detail:item.asset+' / +'+item.at+'s',
      status:reasons.length ? 'Hold' : 'In scope', evidence:reasons.join(' · ') || 'All checks passed'}
  })
  return {rows, passed:rows.filter(r=>r.status==='In scope').length, stopped}
}
