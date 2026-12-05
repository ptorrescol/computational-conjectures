'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const { alternatingCorners, certificateArchives } = require('./examples.json');
assert.equal(alternatingCorners.length, 4);
for (const [index, corner] of alternatingCorners.entries()) {
  assert.equal(corner.length, 3);
  assert(corner.every(coordinate => coordinate === 0 || coordinate === 1));
  for (const other of alternatingCorners.slice(0, index)) {
    const squaredDistance = corner.reduce((sum, coordinate, axis) => {
      return sum + (coordinate - other[axis]) ** 2;
    }, 0);
    assert.equal(squaredDistance, 2);
  }
}
console.log('Verified the alternating-corner tetrahedron.');

assert.equal(Object.keys(certificateArchives).length, 3);
for (const [file, digest] of Object.entries(certificateArchives)) {
  const contents = readFileSync(join(__dirname, 'exploration', 'recorded', file));
  assert.equal(createHash('sha256').update(contents).digest('hex'), digest, file);
}
console.log('Verified all three archived job hashes.');

for (const file of ['verify-four-point.mjs', 'verify-five-point.mjs']) {
  const result = spawnSync(process.execPath, [join(__dirname, 'exploration', file)], { stdio: 'inherit' });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, file);
}
