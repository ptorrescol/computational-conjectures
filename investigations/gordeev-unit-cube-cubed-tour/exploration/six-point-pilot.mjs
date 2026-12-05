import assert from "node:assert/strict";

// Coordinates are multiples of 1/4. Products below stay within safe integers.
const grid = 4;
const scale = 1_000_000;
const sqrt2Lower = 1_414_213;
assert(sqrt2Lower ** 2 < 2 * scale ** 2 && (sqrt2Lower + 1) ** 2 > 2 * scale ** 2);
const edges = [];
for (let i = 0; i < 6; i++) {
  for (let j = i + 1; j < 6; j++) edges.push([i, j]);
}
const edgeIndex = (a, b) => edges.findIndex(([i, j]) => i === Math.min(a, b) && j === Math.max(a, b));
function permutations(values) {
  if (!values.length) return [[]];
  return values.flatMap((first, index) =>
    permutations(values.filter((_, i) => i !== index)).map((tail) => [first, ...tail]),
  );
}
const tours = permutations([1, 2, 3, 4, 5])
  .filter((order) => order[0] < order[4])
  .map((order) => {
    const cycle = [0, ...order];
    return cycle.map((v, i) => edgeIndex(v, cycle[(i + 1) % 6]));
  });
assert.equal(tours.length, 60);

function mixture(group) {
  return {
    size: group.length,
    weights: edges.map((_, e) => [e, group.filter((tour) => tour.includes(e)).length])
      .filter(([, weight]) => weight),
  };
}
const required = (pairs) => {
  const indices = pairs.map(([a, b]) => edgeIndex(a, b));
  return mixture(tours.filter((tour) => indices.every((e) => tour.includes(e))));
};
const baseline = [...tours.map((tour) => mixture([tour])), ...edges.map((pair) => required([pair]))];
const terms = Array.from({ length: 3 * grid ** 2 + 1 }, (_, q) => {
  const a = Math.floor(Math.sqrt(q / 2));
  if (2 * a * a === q) return [q * a, 0];
  const n = q * scale ** 2;
  let lower = Math.floor(Math.sqrt(n));
  while (lower ** 2 > n) lower--;
  while ((lower + 1) ** 2 <= n) lower++;
  return [0, q * (lower + Number(lower ** 2 < n))];
});
assert(Number.isSafeInteger((2 * grid * scale + 1) ** 2));
assert(Number.isSafeInteger(60 * 6 * 3 * grid ** 2 * (2 * grid * scale + 1)));

function passes(lengths, { size, weights }, repeated) {
  let margin = 8 * grid ** 3 * size;
  let upper = 0;
  for (const [e, weight] of weights) {
    const [sqrt2, other] = terms[lengths[e]];
    margin -= weight * sqrt2;
    upper += weight * other;
  }
  return (margin > 0 && upper <= margin * sqrt2Lower) ||
    (repeated && margin === 0 && upper === 0);
}

function checkBox({ lo, hi }, candidates) {
  const free = lo.map((_, v) => v).filter((v) => hi[v] > lo[v]);
  const p = lo.slice();
  const lengths = edges.map(() => 0);
  let surviving = candidates;
  let corners = 0;
  const count = 2 ** free.length;
  for (let step = 0; step < count && surviving.length; step++) {
    const mask = (2593 * step) & (count - 1);
    corners++;
    free.forEach((v, bit) => { p[v] = ((mask >> bit) & 1) ? hi[v] : lo[v]; });
    for (const [e, [a, b]] of edges.entries()) {
      lengths[e] = (p[3 * a] - p[3 * b]) ** 2 +
        (p[3 * a + 1] - p[3 * b + 1]) ** 2 + (p[3 * a + 2] - p[3 * b + 2]) ** 2;
    }
    const repeated = lengths.includes(0);
    surviving = surviving.filter((candidate) => passes(lengths, candidate, repeated));
  }
  return { corners, certificate: surviving[0] };
}

const patterns = [
  [[0, 1], [0, 1], [0, 1]], [[0, 1], [0, 1], [0, 2]],
  [[0, 1], [0, 1], [2, 3]], [[0, 1], [0, 2], [0, 3]],
  [[0, 1], [1, 2], [2, 3]], [[0, 1], [0, 2], [1, 2]],
  [[0, 1], [1, 2], [3, 4]], [[0, 1], [2, 3], [4, 5]],
];
function runBounded(pattern) {
  const lo = Array(18).fill(0);
  const hi = Array(18).fill(grid);
  pattern.forEach(([a, b], axis) => { hi[3 * a + axis] = 0; lo[3 * b + axis] = grid; });
  const pending = [{ lo, hi, depth: 0 }];
  const start = Date.now();
  let boxes = 0, corners = 0, certified = 0, volume = 0, blocked = 0;
  while (pending.length && boxes < 450 && Date.now() - start < 700) {
    const box = pending.pop();
    boxes++;
    const check = checkBox(box, baseline);
    corners += check.corners;
    if (check.certificate) {
      certified++;
      volume += 2 ** -box.depth;
      continue;
    }
    let split = 0;
    for (let v = 1; v < 18; v++) {
      if (box.hi[v] - box.lo[v] > box.hi[split] - box.lo[split]) split = v;
    }
    if (box.hi[split] - box.lo[split] < 2) {
      blocked++;
      continue;
    }
    const midpoint = (box.hi[split] + box.lo[split]) / 2;
    const leftHi = box.hi.slice();
    const rightLo = box.lo.slice();
    leftHi[split] = midpoint;
    rightLo[split] = midpoint;
    pending.push({ lo: rightLo, hi: box.hi, depth: box.depth + 1 },
      { lo: box.lo, hi: leftHi, depth: box.depth + 1 });
  }
  return { pattern, boxes, corners, certified, volume, blocked, pending: pending.length, ms: Date.now() - start };
}

const examples = [
  {
    lo: [0, 0, 0, 4, 4, 0, 0, 0, 0, 0, 3, 4, 0, 0, 0, 3, 0, 3],
    hi: [0, 0, 1, 4, 4, 1, 1, 1, 0, 1, 4, 4, 1, 1, 1, 4, 1, 4],
    pairs: [[1, 3], [1, 5]],
  },
  {
    lo: [0, 0, 0, 4, 0, 3, 0, 0, 0, 0, 4, 3, 3, 3, 0, 0, 3, 4],
    hi: [0, 1, 1, 4, 1, 4, 1, 0, 1, 1, 4, 4, 4, 4, 0, 1, 4, 4],
    pairs: [[0, 2], [3, 5]],
  },
];
const target = examples.map((box) => {
  assert(!checkBox(box, baseline).certificate);
  const check = checkBox(box, [required(box.pairs)]);
  assert(check.certificate);
  return { pairs: box.pairs, tours: check.certificate.size, corners: check.corners };
});
const broad = process.argv.includes("--broad") ? patterns.map(runBounded) : undefined;
console.log(JSON.stringify({ target, broad }, null, 2));
