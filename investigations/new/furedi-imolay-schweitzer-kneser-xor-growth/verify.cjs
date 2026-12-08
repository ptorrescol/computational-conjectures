'use strict';

const assert = require('node:assert/strict');
const { binaryFormLists } = require('./examples.json');

const nonzero = [1, 2, 3, 4, 5, 6, 7];
assert.equal(binaryFormLists.length, 5);
for (const list of binaryFormLists) {
  assert(list.length >= 1 && list.length <= 4);
  assert(list.every(form => nonzero.includes(form)));
  assert.equal(new Set(list).size, list.length);
}

const planes = new Map();
for (const a of nonzero) {
  for (const b of nonzero.filter(b => b > a)) {
    const plane = [a, b, a ^ b].sort((a, b) => a - b);
    planes.set(plane.join(','), plane);
  }
}
const kernels = [[], ...nonzero.map(form => [form]), ...planes.values()];
assert.equal(kernels.length, 15);
for (const kernel of kernels) {
  const avoided = binaryFormLists.filter(list => list.every(form => !kernel.includes(form)));
  assert.equal(avoided.length, 5 - 2 * Math.log2(kernel.length + 1));
}

const toVariables = mask => [0, 1, 2].filter(index => mask & (1 << index));
const baseLists = binaryFormLists.map(list => list.map(toVariables));

function verifyConstruction(threeVariableBlocks, singletonBlocks, q, k) {
  const blocks = [
    ...Array.from({ length: threeVariableBlocks }, () => ({ lists: baseLists, width: 3 })),
    ...Array.from({ length: singletonBlocks }, () => ({ lists: [[[0]]], width: 1 })),
  ];
  let terms = [[]];
  let dimension = 0;
  for (const { lists, width } of blocks) {
    const shifted = lists.map(list => list.map(form => form.map(index => index + dimension)));
    terms = terms.flatMap(term => [term, ...shifted.map(list => [...term, ...list])]);
    dimension += width;
  }
  terms = terms.filter(term => term.length > 0);
  assert.equal(terms.length, 6 ** threeVariableBlocks * 2 ** singletonBlocks - 1);
  assert(terms.every(term => term.length <= k));

  const vertices = Array.from({ length: q ** dimension }, (_, index) => {
    const point = Array.from({ length: dimension }, (_, place) => Math.floor(index / q ** place) % q);
    return terms.map(term => new Set(Array.from({ length: k }, (_, position) => {
      const value = term[position % term.length].reduce((sum, index) => sum ^ point[index], 0);
      return position * q + value;
    })));
  });
  let pairs = 0;
  for (let i = 0; i < vertices.length; i++) {
    const left = vertices[i];
    assert(left.every(set => set.size === k));
    for (let j = 0; j < i; j++) {
      const right = vertices[j];
      const disjoint = left.filter((set, index) => [...set].every(value => !right[index].has(value)));
      assert.equal(disjoint.length % 2, 1, `Nonadjacent vertices ${i} and ${j}`);
      pairs++;
    }
  }
  console.log(`${terms.length} factors, n=${k * q}, k=${k}: ${vertices.length} vertices, ${pairs} pairs`);
}

console.log('Verified disjointness counts for all 15 proper kernels.');
verifyConstruction(1, 0, 4, 4);
verifyConstruction(1, 1, 2, 5);
verifyConstruction(2, 0, 2, 8);
