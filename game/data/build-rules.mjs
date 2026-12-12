import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const files = ['campaign.js', 'language-culture.js', 'mind-machines.js', 'relay.js', 'engine.js', 'instruments.js'];
const rules = '// Generated from game/data with node game/data/build-rules.mjs.\n' +
  files.map(name => readFileSync(new URL('data/' + name, root), 'utf8')).join('\n');
const context = vm.createContext({ window: {} });
vm.runInContext(rules, context);
const { AtlasChapters, AtlasField, AtlasRelay } = context.window;
if (AtlasChapters.length !== 6 || AtlasField.investigations.length !== 18 || AtlasRelay.shifts.length !== 3) {
  throw new Error('Campaign is missing a chapter, case, or final shift.');
}
for (const item of AtlasField.investigations) {
  if (item.models.length !== 3 || item.tests.length !== 5 || item.tests.some(test =>
    test.arms.length !== 2 || test.rates.length !== 3 || test.rates.some(row =>
      row.length !== 2 || row.some(rate => !Number.isFinite(rate) || rate <= 0 || rate >= 1)
    )
  )) throw new Error('Invalid experiment in ' + item.id);
}
const filename = new URL('rules.js', root);
if (process.argv.includes('--check')) {
  if (readFileSync(filename, 'utf8') !== rules) throw new Error('Run the rules build before verifying.');
  console.log('Embedded rules match the 18 authored cases.');
} else writeFileSync(filename, rules);
