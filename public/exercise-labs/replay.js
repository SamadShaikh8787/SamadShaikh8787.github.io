// Times are integer seconds relative to exercise start.
export const sample = {
  steps: [
    {id:'E1', host:'LAB-A', signal:'Process start', at:10},
    {id:'E2', host:'LAB-B', signal:'File change', at:40},
    {id:'E3', host:'LAB-A', signal:'Group change', at:90},
    {id:'E4', host:'LAB-B', signal:'Session start', at:120}
  ],
  alerts: [
    {id:'A1', host:'LAB-A', signal:'Process start', at:18},
    {id:'A2', host:'LAB-B', signal:'File change', at:84},
    {id:'A3', host:'LAB-B', signal:'Group change', at:94},
    {id:'A4', host:'LAB-B', signal:'Session start', at:141}
  ]
}

function ordered(rows) {
  const ids = new Set()
  if (!Array.isArray(rows) || rows.length > 1000) throw Error('Expected up to 1,000 rows per list.')
  for (const row of rows) {
    if (![row?.id,row?.host,row?.signal].every(x => typeof x === 'string' && x.trim()) ||
        !Number.isSafeInteger(row.at) || row.at < 0 || ids.has(row.id))
      throw Error('Check unique IDs, host, signal and nonnegative integer times.')
    ids.add(row.id)
  }
  return [...rows].sort((a,b) => a.at-b.at)
}

export function replay({steps,alerts}, windowSeconds) {
  const pending = ordered(alerts)
  if (!Number.isInteger(windowSeconds) || windowSeconds < 0 || !steps?.length)
    throw Error('Include exercise steps and a valid time window.')
  const rows = ordered(steps).map(step => {
    const i = pending.findIndex(a => a.host === step.host && a.signal === step.signal &&
      a.at >= step.at && a.at-step.at <= windowSeconds)
    const match = i < 0 ? null : pending.splice(i,1)[0]
    return {id:step.id, label:step.signal, detail:step.host+' / +'+step.at+'s',
      status:match ? 'Matched' : 'Gap', evidence:match ? match.id+' after '+(match.at-step.at)+'s' : 'No eligible alert'}
  })
  return {rows, passed:alerts.length-pending.length, unmatched:pending.map(a=>a.id), windowSeconds}
}
