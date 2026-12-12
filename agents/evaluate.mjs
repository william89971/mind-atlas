import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { act } from './informed.mjs';

const decode = value => JSON.parse(JSON.stringify(value));
const root = new URL('../game/', import.meta.url);
const kernelFile = readFileSync(new URL('ga-kernel.js', root), 'utf8');
const rulesFile = readFileSync(new URL('rules.js', root), 'utf8');
function setup(source = rulesFile) {
  const context = vm.createContext({ window: {} });
  vm.runInContext(kernelFile + '\n' + source, context);
  return context.window;
}
function run(world, entry, truth, seed, policy) {
  const K = world.GAKernel(world.GAME_RULES, reset => seed => reset(seed, s => {
    K.def.env.setup(s, { spec: { id: entry.id, difficulty: entry.difficulty, mechanism: truth } });
  }));
  K.api.reset(seed);
  let random = Math.imul(seed, 11781) >>> 0;
  for (let i = 0; i < 32 && K.api.status() === 'playing'; i++) {
    const legal = K.api.legalActions();
    const observation = K.def.env.observe(K.api.state());
    assert(!Object.hasOwn(observation, 'hidden'));
    const ids = legal.filter(action => !action.idle);
    random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
    const move = policy === 'informed' ? act({ observation, legal }) : ids[random % ids.length].id;
    assert(K.api.step(move), move);
  }
  const outcome = K.def.env.verify(K.api.state());
  assert(['won', 'lost'].includes(outcome.outcome));
  return decode(outcome);
}
const standard = setup();
// Retain credit costs, tests, and reports. Scramble which mechanism generated each study's data.
const scrambled = setup(rulesFile.replace('test.rates[mission.hidden].map', 'test.rates[tools.int(0, 2)].map'));
const metrics = [];
for (const entry of standard.AtlasField.investigations) {
  const tally = { id: entry.id, guided: 0, random: 0, scrambled: 0, n: 0 };
  for (let truth = 0; truth < 3; truth++) {
    for (let trial = 0; trial < 10; trial++) {
      const seed = 8000 + truth * 401 + trial;
      const result = run(standard, entry, truth, seed, 'informed');
      tally.guided += Number(result.success);
      tally.random += Number(run(standard, entry, truth, seed, 'random').success);
      tally.scrambled += Number(run(scrambled, entry, truth, seed, 'informed').success);
      tally.n++;
    }
  }
  assert(tally.guided > tally.random, entry.id);
  assert(tally.guided >= 22, JSON.stringify(tally));
  metrics.push(tally);
}
const total = Object.fromEntries(['guided', 'random', 'scrambled', 'n'].map(key => [key, metrics.reduce((sum, row) => sum + row[key], 0)]));
assert(total.guided - total.scrambled > .35 * total.n);
console.log(JSON.stringify({ total, metrics }));
