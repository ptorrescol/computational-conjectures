'use strict';

const assert = require('node:assert/strict');

const origin = [0, 0];
const diameterCap = 36;
const distanceBudget = 12;
const targetSize = 28;
const expectedNorms = [1, 3, 4, 7, 9, 12, 13, 16, 19, 21, 25, 27, 28, 31, 36];

function squaredDistance([x, y], [u, v]) {
  const a = x - u;
  const b = y - v;
  return a * a + a * b + b * b;
}

function checkWitness() {
  const points = [];
  for (let x = -3; x <= 2; x++) {
    for (let y = 0; y <= 5; y++) {
      if (x + y >= 0 && x + y <= 5 && !(x === -3 && y === 4)) {
        points.push([x, y]);
      }
    }
  }
  points.push([3, 1]);
  assert.equal(points.length, 27);

  const tally = new Map();
  const diameterPairs = [];
  for (const [i, p] of points.entries()) {
    for (const q of points.slice(0, i)) {
      const d = squaredDistance(p, q);
      tally.set(d, (tally.get(d) ?? 0) + 1);
      if (d === 28) diameterPairs.push([p, q]);
    }
  }
  assert.deepEqual([...tally].sort(([a], [b]) => a - b), [
    [1, 61], [3, 48], [4, 45], [7, 66], [9, 27], [12, 21],
    [13, 36], [16, 12], [19, 18], [21, 12], [25, 3], [28, 2],
  ]);
  assert.deepEqual(diameterPairs, [[[3, 1], [-3, 3]], [[3, 1], [-3, 5]]]);
}

function* subsets(values, count, start = 0, selected = []) {
  if (count === 0) {
    yield selected;
    return;
  }
  for (let i = start; i <= values.length - count; i++) {
    yield* subsets(values, count - 1, i + 1, [...selected, values[i]]);
  }
}

// A matching of incompatible pairs gives disjoint forced deletions.
// Branch on the two deletions at one matched edge if the bound is insufficient.
let nodes = 0;
function canKeep(compatible, vertices, target) {
  nodes++;
  if (vertices.length < target) return false;

  const endpoints = new Set();
  let conflict;
  for (const u of vertices) {
    if (endpoints.has(u)) continue;
    const v = vertices.find((w) => w !== u && !endpoints.has(w) && !compatible[u][w]);
    if (v === undefined) continue;
    endpoints.add(u);
    endpoints.add(v);
    conflict = [u, v];
  }
  if (vertices.length - endpoints.size / 2 < target) return false;
  if (!conflict) return true;
  return conflict.some((v) => canKeep(compatible, vertices.filter((u) => u !== v), target));
}

function checkUpperBound() {
  const pool = [];
  const diameters = [];
  // Q(x,y) >= 3x^2/4 and Q(x,y) >= 3y^2/4, so neither coordinate can reach 7.
  for (let x = -6; x <= 6; x++) {
    for (let y = -6; y <= 6; y++) {
      const point = [x, y];
      const d = squaredDistance(point, origin);
      if (d > diameterCap) continue;
      pool.push(point);
      if (x > 0 && y >= 0 && x >= y) diameters.push({ point, d });
    }
  }
  const norms = [...new Set(diameters.map(({ d }) => d))].sort((a, b) => a - b);
  assert.deepEqual(norms, expectedNorms);
  assert.equal(diameters.length, 15);

  let cases = 0;
  let largestPool = 0;
  for (const { point, d } of diameters) {
    const shorter = norms.filter((value) => value < d);
    for (const extras of subsets(shorter, Math.min(distanceBudget - 1, shorter.length))) {
      const allowed = new Set([d, ...extras]);
      const candidates = pool.filter((p) =>
        allowed.has(squaredDistance(p, origin)) && allowed.has(squaredDistance(p, point)));
      largestPool = Math.max(largestPool, candidates.length);
      const compatible = candidates.map((p) => candidates.map((q) =>
        allowed.has(squaredDistance(p, q))));
      const vertices = candidates.map((_, i) => i);
      assert.equal(canKeep(compatible, vertices, targetSize - 2), false,
        JSON.stringify({ diameterVector: point, allowed: [...allowed] }));
      cases++;
    }
  }
  assert.equal(cases, 466);
  assert.equal(largestPool, 40);
  return { cases, largestPool, nodes };
}

checkWitness();
const result = checkUpperBound();
console.log('Verified the 27-point witness and both pairs at squared distance 28.');
console.log(JSON.stringify(result));
