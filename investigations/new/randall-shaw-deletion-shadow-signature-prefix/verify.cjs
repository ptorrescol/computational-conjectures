'use strict';

const assert = require('node:assert/strict');

function words(length) {
  let level = [''];
  for (let i = 0; i < length; i++) {
    level = level.flatMap(word => ['1', '2', '3'].map(letter => word + letter));
  }
  return level;
}

function deletions(word) {
  return Array.from(word, (_, i) => word.slice(0, i) + word.slice(i + 1));
}

function signature(word) {
  return ['3', '2', '1'].map(letter =>
    Array.from(word).filter(character => character === letter).length
  ).join('');
}

function shadowSize(family) {
  return new Set(family.flatMap(deletions)).size;
}

function prefix(length) {
  return words(length).filter(word => signature(word) <= '11' + (length - 2));
}

const four = words(4).filter(word => !word.includes('2') || !word.includes('3'));
four.push('1123');
const five = words(5).filter(word =>
  !word.includes('3') || (!word.includes('2') && Number(signature(word)[0]) <= 3)
);
assert.deepEqual([four.length, shadowSize(four), prefix(4).length, shadowSize(prefix(4))], [32, 16, 32, 17]);
assert.deepEqual([five.length, shadowSize(five), prefix(5).length, shadowSize(prefix(5))], [57, 30, 57, 32]);

function parentMasks(length) {
  const lower = words(length - 1);
  const position = new Map(lower.map((word, i) => [word, i]));
  const parents = words(length).map(word =>
    deletions(word).reduce((mask, child) => mask | (1 << position.get(child)), 0)
  );
  return { parents, lowerSize: lower.length };
}

function maxParents(level, shadowCardinality) {
  if (shadowCardinality === 0) return { maximum: 0, visited: 1 };

  let maximum = 0;
  let visited = 0;
  const limit = 1 << level.lowerSize;
  let shadow = (1 << shadowCardinality) - 1;
  while (shadow < limit) {
    let count = 0;
    for (const parent of level.parents) {
      if ((shadow & parent) === parent) count++;
    }
    maximum = Math.max(count, maximum);
    visited++;

    // Move the lowest movable set bit left and pack the displaced bits right.
    const bottomBit = shadow & -shadow;
    const advanced = shadow + bottomBit;
    const displaced = ((advanced ^ shadow) >>> 2) / bottomBit;
    shadow = advanced | displaced;
  }
  return { maximum, visited };
}

for (let length = 1; length <= 3; length++) {
  const upper = words(length);
  const level = parentMasks(length);
  const capacities = Array.from({ length: level.lowerSize + 1 }, (_, size) =>
    maxParents(level, size).maximum
  );
  for (const endpoint of new Set(upper.map(signature))) {
    const family = upper.filter(word => signature(word) <= endpoint);
    const minimum = capacities.findIndex(capacity => capacity >= family.length);
    assert.equal(shadowSize(family), minimum);
  }
}
assert.deepEqual(maxParents(parentMasks(4), 15), { maximum: 31, visited: 17383860 });

function signatureClasses(length) {
  const classes = new Map();
  for (const word of words(length)) {
    const key = signature(word);
    const group = classes.get(key);
    if (group) {
      group.size++;
    } else {
      classes.set(key, { representative: word, size: 1 });
    }
  }
  return classes;
}

const lowerClasses = [...signatureClasses(4)];
const lowerPosition = new Map(lowerClasses.map(([key], i) => [key, i]));
const upperClasses = [...signatureClasses(5).values()].map(group => ({
  size: group.size,
  // The full orbit shadows exactly the orbits of the representative's deletions.
  shadow: deletions(group.representative).reduce((mask, child) =>
    mask | (1 << lowerPosition.get(signature(child))), 0)
}));
let minimum = Infinity;
let families = 0;
function visit(index, size, shadow) {
  if (size === 57) {
    let cost = 0;
    for (let i = 0; i < lowerClasses.length; i++) {
      if (shadow & (1 << i)) cost += lowerClasses[i][1].size;
    }
    minimum = Math.min(minimum, cost);
    families++;
    return;
  }
  if (size > 57 || index === upperClasses.length) return;
  const group = upperClasses[index];
  visit(index + 1, size, shadow);
  visit(index + 1, size + group.size, shadow | group.shadow);
}
visit(0, 0, 0);
assert.deepEqual({ minimum, families }, { minimum: 30, families: 8082 });
console.log('Verified the two examples, the first ternary failure, and both finite optima.');
