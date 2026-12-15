'use strict';

const assert = require('node:assert/strict');
const { uniformity, parallelClasses } = require('./examples.json');

const overlap = (left, right) => left.filter(point => right.includes(point)).length;
assert.equal(uniformity, 3);
assert.equal(parallelClasses.length, 4);
const points = Array.from({ length: 9 }, (_, i) => i + 1);
for (const edges of parallelClasses) {
  assert.equal(edges.length, 3);
  assert(edges.every(edge => edge.length === uniformity));
  assert.deepEqual(edges.flat().sort((a, b) => a - b), points);
}
for (let i = 0; i < parallelClasses.length; i++) {
  for (let j = 0; j < i; j++) {
    for (const edge of parallelClasses[i]) {
      for (const other of parallelClasses[j]) assert.equal(overlap(edge, other), 1);
    }
  }
}
const weight = parallelClasses.reduce((sum, edges) => sum + edges.length * (edges.length - 1), 0);
assert.equal(weight, 24);

let orders = 0;
let separated = 0;
const labels = [0, 1, 2];
function countRelativeOrders(word, remaining) {
  if (word.length === 9) {
    orders++;
    if (labels.some(a => labels.some(b => word.lastIndexOf(a) < word.indexOf(b)))) separated++;
    return;
  }
  for (const label of labels.filter(label => remaining[label] > 0)) {
    const next = [...remaining];
    next[label]--;
    countRelativeOrders([...word, label], next);
  }
}
countRelativeOrders([], [3, 3, 3]);
assert.equal(orders, 1680);
assert.equal(separated, 384);

const permutations = labels.flatMap(a => labels.filter(b => a !== b).map(b => [a, b, 3 - a - b]));
const parity = ([a, b, c]) => (Number(a > b) + Number(a > c) + Number(b > c)) % 2;
for (let i = 0; i < permutations.length; i++) {
  for (let j = 0; j < i; j++) {
    const disjoint = permutations[i].every((value, row) => value !== permutations[j][row]);
    assert.equal(disjoint, parity(permutations[i]) === parity(permutations[j]));
  }
}
console.log(`Verified weight ${weight}, ${separated}/${orders} separating orders, and 15 transversal pairs.`);
