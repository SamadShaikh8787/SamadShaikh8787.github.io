import test from 'node:test'
import assert from 'node:assert/strict'
import {replay,sample as events} from './replay.js'
import {review,sample as plan} from './scope.js'

test('wrong host stays unmatched',()=>assert.deepEqual(replay(events,120).unmatched,['A3']))
test('default replay',()=>assert.equal(replay(events,30).passed,2))
test('inclusive upper limit',()=>assert.equal(replay(events,44).passed,3))
test('no early alert',()=>assert.equal(replay({...events,alerts:[{...events.alerts[0],at:9}]},30).passed,0))
test('no double counting',()=>assert.equal(replay({...events,steps:[events.steps[0],{...events.steps[0],id:'X'}]},30).passed,1))
test('duplicate IDs rejected',()=>assert.throws(()=>replay({...events,alerts:[...events.alerts,...events.alerts]},30)))
test('start included and end excluded',()=>assert.deepEqual(review(plan,false).rows.map(r=>r.status),['In scope','Hold','Hold','Hold']))
test('exclusion wins',()=>assert.equal(review(plan,false).rows[1].evidence,'Excluded asset'))
test('stop overrides matches',()=>assert.equal(review(plan,true).passed,0))
test('missing ticket fails closed',()=>assert.equal(review({...plan,plan:[{...plan.plan[0],ticket:undefined}]},false).passed,0))
test('malformed policy',()=>assert.throws(()=>review({...plan,policy:{}},false)))
test('collect multiple reasons',()=>assert.equal(review({...plan,plan:[{...plan.plan[0],activity:'Other',asset:'Other'}]},false).rows[0].evidence,'Unlisted asset · Unlisted activity'))
