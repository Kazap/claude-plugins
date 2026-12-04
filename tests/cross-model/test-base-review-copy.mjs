// The cross-model plugin follows its own copy of the adversarial review, in plugins/cross-model/base-review/.
// This test fails when that copy differs from plugins/adversarial/skills/review/ (SKILL.md and references/).
// To resync: rm -rf plugins/cross-model/base-review && mkdir plugins/cross-model/base-review &&
//   cp -R plugins/adversarial/skills/review/SKILL.md plugins/adversarial/skills/review/references plugins/cross-model/base-review/
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const source = join(root, 'plugins/adversarial/skills/review');
const copy = join(root, 'plugins/cross-model/base-review');

function files(dir, base = dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name === '.DS_Store') return [];
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path, base) : [relative(base, path)];
  });
}

const expected = ['SKILL.md', ...files(join(source, 'references')).map((f) => join('references', f))].sort();
const actual = files(copy).sort();
const problems = [];
for (const f of expected) {
  if (!actual.includes(f)) problems.push(`missing in copy: ${f}`);
  else if (!readFileSync(join(source, f)).equals(readFileSync(join(copy, f)))) problems.push(`differs: ${f}`);
}
for (const f of actual) if (!expected.includes(f)) problems.push(`extra in copy: ${f}`);

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`${problems.length} problem(s); resync as the comment at the top of this file says.`);
  process.exit(1);
}
console.log(`base-review copy identical: ${expected.length} files`);
