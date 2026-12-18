import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const window = {};
for (const file of ['rules.js', 'learning/content.js', 'learning/core.js']) {
  vm.runInNewContext(readFileSync(new URL(file, root), 'utf8'), { window });
}
const { AtlasLearning: concepts, AtlasReviewCore: core } = window;
const ids = window.AtlasField.investigations.map(entry => entry.id);
assert.equal(ids.length, 18);
assert.equal(Object.keys(concepts).length, 18);
for (const id of ids) {
  const item = concepts[id];
  assert(item.recall && item.principle && item.checks.length >= 2);
  assert.equal(item.scenarios.length, 2);
  assert.notEqual(item.scenarios[0].setting, item.scenarios[1].setting);
  for (const scenario of item.scenarios) {
    assert(scenario.question && scenario.situation);
    assert.equal(scenario.options.length, 3);
    assert.equal(new Set([...scenario.options.map(choice => choice.label)]).size, 3);
    assert(scenario.options.every(choice => choice.consequence));
  }
  const positions = [0, 1, 2].map(i => core.orderFor(id, i).indexOf(0));
  assert.equal(new Set(positions).size, 3);
}
const day = 86400000;
const t0 = Date.parse('2026-12-11T12:00:00Z');
const right = { answer: 0, confidence: 'fairly', variant: 0, note: 'Chance fluctuations differ from signal.' };
const wrong = { answer: 2, confidence: 'very', variant: 0, note: 'My original assumption.' };

let result = core.record(null, wrong, t0);
assert.equal(result.overconfident, 1);
assert.equal(result.dueAt - t0, 600000);
assert.equal(result.firstCorrectAt, null);
assert.equal(core.readiness(result, t0), 'retry');

result = core.record(result, { ...right, variant: 1 }, t0 + 1000);
assert.equal(result.delayed, 0);
assert.equal(result.firstCorrectAt, t0 + 1000);
const due = result.dueAt;
assert.equal(due - t0 - 1000, day);

result = core.record(result, right, t0 + day / 2);
assert.equal(result.delayed, 0);
assert.equal(result.dueAt, due);
assert.equal(core.readiness(result, due), 'due');

for (const [index, gap] of [3, 7, 14, 30, 30].entries()) {
  const now = result.dueAt;
  result = core.record(result, right, now);
  assert.equal(result.delayed, index + 1);
  assert.equal(result.dueAt - now, gap * day);
}
// Early practice can change the parity of attempts without changing the scheduled example.
const initial = core.record(null, right, t0);
const early = core.record(initial, {...right, variant:1}, t0+1000);
const scheduled = core.nextVariant(early, early.dueAt);
assert.equal(scheduled,1);
const missed = core.record(early, {...wrong, variant:scheduled}, early.dueAt);
assert.equal(core.nextVariant(missed, early.dueAt+1),0);
assert.equal(core.nextVariant(missed, missed.dueAt),0);

const lapse = result.dueAt;
result = core.record(result, wrong, lapse);
assert.equal(result.interval, 0);
assert.equal(result.dueAt - lapse, 600000);
assert.equal(result.delayed, 5);
assert.equal(result.overconfident, 2);
assert.equal(result.history.length, 8);
assert.equal(core.readRecords({ version: 1, records: { 'psych-1': result, nope: result } })['psych-1'].attempts, 9);
assert.deepEqual(JSON.parse(JSON.stringify(core.nextQueue(ids, {}, t0, 'due'))).map(id => id.split('-')[0]),
  ['psych', 'neuro', 'ling', 'anthro', 'phil', 'ai']);
console.log('18 concepts, 36 contrasting scenarios, answer positions, mixed selection, confidence, and review scheduling passed.');

for(const file of ['learning/atlas.js','learning/benches.js']) vm.runInNewContext(readFileSync(new URL(file,root),'utf8'),{window});
const {routes,cards}=window.AtlasCatalog;
assert.deepEqual([...routes.flatMap(r=>[...r[2]])].sort(),[...ids].sort());
for(const id of ids){
  assert(Object.hasOwn(cards,cards[id][0]));
  assert.notEqual(id.split('-')[0],cards[id][0].split('-')[0]);
  assert(cards[id].every(s=>s.length));
}
const {pulseTrace,classify,threshold,sampleReading}=window.AtlasInstruments;
assert(pulseTrace(1,false).some(x=>x.spike));
assert(!pulseTrace(3,false).some(x=>x.spike));
assert(!pulseTrace(1,true).some(x=>x.spike));
assert.equal(classify(false).test,2);assert.equal(classify(true).test,4);
assert.equal(threshold(2).falseAlarms,3);assert.equal(threshold(4).falseAlarms,0);
assert.equal(threshold(2).hits,6);assert.equal(threshold(4).hits,3);
for(const entry of window.AtlasField.investigations){
  const i=entry.tests.findIndex(t=>window.AtlasField.samePredictions(t));
  assert(i>=0);
  for(const counts of [[0,14],[7,7],[14,0]]){
    assert.equal(sampleReading(entry,{index:i,n:14,counts}).kind,'same');
  }
}
const memory=window.AtlasField.byId['psych-1'];
const kinds=new Set();
for(let a=0;a<=14;a++) for(let b=0;b<=14;b++) kinds.add(sampleReading(memory,{index:0,n:14,counts:[a,b]}).kind);
assert(kinds.has('uncertain') && kinds.has('leader'));
console.log('All 18 atlas bridges, teaching instruments, nondiagnostic controls and ambiguous evidence verified.');
