import assert from "node:assert/strict";

// Coordinates are multiples of 1 / grid at every box vertex.
const grid = 4;
const scale = 1_000_000n;
const edgePairs = [];
for (let i = 0; i < 5; i++) {
  for (let j = i + 1; j < 5; j++) edgePairs.push([i, j]);
}

function permutations(values) {
  if (values.length === 0) return [[]];
  return values.flatMap((first, index) => {
    const rest = values.filter((_, position) => position !== index);
    return permutations(rest).map((suffix) => [first, ...suffix]);
  });
}

const tours = permutations([1, 2, 3, 4])
  .filter(([a, , , d]) => a < d)
  .map((order) => {
    const cycle = [0, ...order];
    return cycle.map((v, i) => {
      const w = cycle[(i + 1) % cycle.length];
      return edgePairs.findIndex(([a, b]) => a === Math.min(v, w) && b === Math.max(v, w));
    });
  });
assert.equal(tours.length, 12);

function mix(group) {
  const weights = edgePairs.map((_, edge) => BigInt(group.filter((tour) => tour.includes(edge)).length));
  return { weights, size: group.length };
}

const singleTours = tours.map((tour) => mix([tour]));
const toursThroughEdge = edgePairs.map((_, edge) => mix(tours.filter((tour) => tour.includes(edge))));
assert(toursThroughEdge.every(({ size }) => size === 6));
const candidates = [...singleTours, ...toursThroughEdge];

const faceContacts = [
  [[0, 1], [0, 1], [0, 1]],
  [[0, 1], [0, 1], [0, 2]],
  [[0, 1], [0, 1], [2, 3]],
  [[0, 1], [0, 2], [0, 3]],
  [[0, 1], [1, 2], [2, 3]],
  [[0, 1], [0, 2], [1, 2]],
  [[0, 1], [1, 2], [3, 4]],
];

function integerSqrt(n) {
  let low = 0n;
  let high = 8n * scale;
  assert(high * high > n);
  while (high - low > 1n) {
    const mid = (low + high) / 2n;
    if (mid * mid <= n) low = mid;
    else high = mid;
  }
  return low;
}

const sqrt2Lower = integerSqrt(2n * scale ** 2n);
const terms = Array.from({ length: 3 * grid ** 2 + 1 }, (_, q) => {
  for (let a = 0; 2 * a * a <= q; a++) {
    if (2 * a * a === q) return { sqrt2: BigInt(q * a), rationalUpper: 0n };
  }
  const n = BigInt(q) * scale ** 2n;
  const root = integerSqrt(n);
  const ceil = root * root === n ? root : root + 1n;
  return { sqrt2: 0n, rationalUpper: BigInt(q) * ceil };
});

// A mixture is the sum of its tours divided by size. Multiply by grid^3 * size
// and compare to 8 * grid^3 * size * sqrt(2), keeping sqrt(2) terms exact.
function withinBound(squaredLengths, { weights, size }, allowEquality) {
  let remaining = BigInt(8 * grid ** 3 * size);
  let rationalUpper = 0n;
  for (let edge = 0; edge < edgePairs.length; edge++) {
    const { sqrt2, rationalUpper: upper } = terms[squaredLengths[edge]];
    remaining -= weights[edge] * sqrt2;
    rationalUpper += weights[edge] * upper;
  }
  return (
    (remaining > 0n && rationalUpper <= remaining * sqrt2Lower) ||
    (allowEquality && remaining === 0n && rationalUpper === 0n)
  );
}

function verify(contacts) {
  const lo = Array(15).fill(0);
  const hi = Array(15).fill(grid);
  contacts.forEach(([zero, one], axis) => {
    hi[3 * zero + axis] = 0;
    lo[3 * one + axis] = grid;
  });
  const free = lo.map((_, i) => i).filter((i) => lo[i] < hi[i]);
  assert.equal(free.length, 9);
  let singleTour = 0;
  let averagedTours = 0;
  let maxDepth = 0;
  let checked = 0;
  let cornersChecked = 0;

  function squaredLengths(points) {
    return edgePairs.map(([a, b]) => {
      let total = 0;
      for (let axis = 0; axis < 3; axis++) {
        total += (points[3 * a + axis] - points[3 * b + axis]) ** 2;
      }
      return total;
    });
  }

  function verifyBox(depth) {
    checked++;
    maxDepth = Math.max(maxDepth, depth);
    let remaining = candidates;
    const point = lo.slice();
    for (let mask = 0; mask < 2 ** free.length && remaining.length > 0; mask++) {
      cornersChecked++;
      free.forEach((v, bit) => { point[v] = mask & (1 << bit) ? hi[v] : lo[v]; });
      const lengths = squaredLengths(point);
      remaining = remaining.filter((tour) => withinBound(lengths, tour, lengths.includes(0)));
    }
    if (remaining.length > 0) {
      if (remaining[0].size === 1) singleTour++;
      else averagedTours++;
      return;
    }

    let split = free[0];
    for (const v of free.slice(1)) {
      if (hi[v] - lo[v] > hi[split] - lo[split]) split = v;
    }
    const lower = lo[split];
    const upper = hi[split];
    assert(upper - lower >= 2, `Uncertified box: ${JSON.stringify({ contacts, lo, hi })}`);
    const middle = Math.floor((lower + upper) / 2);
    hi[split] = middle;
    verifyBox(depth + 1);
    hi[split] = upper;
    lo[split] = middle;
    verifyBox(depth + 1);
    lo[split] = lower;
  }

  verifyBox(0);
  const leaves = singleTour + averagedTours;
  assert.equal(checked, 2 * leaves - 1);
  return { contacts, checked, cornersChecked, leaves, maxDepth, singleTour, averagedTours };
}

const results = faceContacts.map(verify);
console.log(JSON.stringify(results, null, 2));
console.log(`Certified all ${results.length} face-contact patterns.`);
