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

// Divisibility requirements for 28 points: a class modulo a lattice element of squared
// length N holds at least ceil(28/N) points, all at squared distances divisible by N.
const planarMax = [1, 3, 5, 7, 9, 12, 13];
function checkDivisibility() {
  const latticeNorms = new Set();
  for (let x = 0; x <= 6; x++) for (let y = 0; y <= 6; y++) latticeNorms.add(squaredDistance([x, y], origin));
  const table = [];
  for (let n = 2; n < targetSize; n++) {
    if (!latticeNorms.has(n)) continue;
    const need = Math.ceil(targetSize / n);
    table.push([n, planarMax.findIndex((g) => g >= need)]);
  }
  assert.deepEqual(table, [[3, 5], [4, 3], [7, 2], [9, 2], [12, 1], [13, 1], [16, 1], [19, 1], [21, 1], [25, 1], [27, 1]]);
  return table;
}

// The logs must cover every diameter direction through squared diameter 196 with no set found.
function checkLogs(table) {
  const fs = require('node:fs');
  const path = require('node:path');
  const dir = path.join(__dirname, 'logs');
  const seen = new Map();
  for (const name of fs.readdirSync(dir).filter((f) => f.endsWith('.txt'))) {
    const lines = fs.readFileSync(path.join(dir, name), 'utf8').split(/\r?\n/);
    const header = lines[0].match(/^size 28 filter true requirements \[(.*)\]$/);
    assert.ok(header, name);
    assert.equal(header[1], table.map(([n, s]) => `(${n}, ${s})`).join(', '), name);
    assert.ok(lines.some((l) => l.startsWith('DONE ')), name);
    for (const line of lines) {
      assert.ok(!/FOUND|OVERFLOW/.test(line), `${name}: ${line}`);
      const m = line.match(/^d (\d+) v \((\d+),(\d+)\) .* feasible (\d+) /);
      if (!m) continue;
      const [d, x, y, feasible] = m.slice(1).map(Number);
      assert.equal(squaredDistance([x, y], origin), d);
      assert.equal(feasible, 0, line);
      seen.set(`${x},${y}`, d);
    }
  }
  let directions = 0;
  for (let x = 1; x * x <= 196; x++) {
    for (let y = 0; y <= x; y++) {
      if (squaredDistance([x, y], origin) > 196) continue;
      assert.ok(seen.has(`${x},${y}`), `missing direction (${x},${y})`);
      directions++;
    }
  }
  assert.equal(directions, 71);
  return directions;
}

// A 16-point family alpha + t*beta with at most 12 distances for every t. Each squared distance
// is Q(a) + t*B(a,b) + t^2*Q(b), so it is enough to count distinct coefficient triples.
function checkFamily() {
  const units = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]];
  const groups = [
    [[0, 0], [[0, 0], ...units]],
    [[1, 1], [[0, 0], [1, 0], [0, 1], [1, -1]]],
    [[-1, 2], [[0, 0], [-1, 1], [-1, 0], [0, 1], [1, 0]]],
  ];
  const points = groups.flatMap(([a, betas]) => betas.map((b) => [a, b]));
  assert.equal(new Set(points.map(String)).size, 16);
  const triples = new Set();
  for (const [i, [a, b]] of points.entries()) {
    for (const [c, e] of points.slice(0, i)) {
      const [x, y] = [a[0] - c[0], a[1] - c[1]];
      const [u, v] = [b[0] - e[0], b[1] - e[1]];
      triples.add([x * x + x * y + y * y, 2 * x * u + x * v + y * u + 2 * y * v, u * u + u * v + v * v].join());
    }
  }
  assert.equal(triples.size, 12);
  assert.ok(!triples.has('0,0,0'));
  assert.ok(triples.has('3,0,0') && triples.has('0,0,1'));
  return triples.size;
}

checkWitness();
const result = checkUpperBound();
const table = checkDivisibility();
const directions = checkLogs(table);
const familyDistances = checkFamily();
console.log('Verified the 27-point witness and both pairs at squared distance 28.');
console.log(JSON.stringify(result));
console.log(`Divisibility table verified; search logs cover all ${directions} directions through squared diameter 196 with no set found.`);
console.log(`The 16-point family has at most ${familyDistances} distances for every integer t.`);
