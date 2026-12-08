'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const cases = path.join(root, 'investigations');
const categories = ['new', 'independent-rediscoveries'];
let count = 0;
for (const category of categories) {
  const directory = path.join(cases, category);
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    if (!entry.isDirectory()) continue;
    const verifier = path.join(directory, entry.name, 'verify.cjs');
    if (!fs.existsSync(verifier)) continue;
    console.log(`\nVerifying ${category}/${entry.name}`);
    const result = spawnSync(process.execPath, [verifier], { cwd: root, stdio: 'inherit' });
    if (result.error) throw result.error;
    if (result.status !== 0) process.exit(result.status || 1);
    count++;
  }
}
if (!count) throw new Error('No investigation verifiers found.');
console.log(`\nAll ${count} investigation verifier(s) passed.`);
