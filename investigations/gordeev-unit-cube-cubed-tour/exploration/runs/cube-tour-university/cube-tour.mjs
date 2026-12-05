import assert from "node:assert/strict";

export const threshold = 8 * Math.SQRT2;
export const grid = 8;
export const patterns = [
  [[0, 1], [0, 1], [0, 1]], [[0, 1], [0, 1], [0, 2]],
  [[0, 1], [0, 1], [2, 3]], [[0, 1], [0, 2], [0, 3]],
  [[0, 1], [1, 2], [2, 3]], [[0, 1], [0, 2], [1, 2]],
  [[0, 1], [1, 2], [3, 4]], [[0, 1], [2, 3], [4, 5]],
];

const scale = 1_000_000;
const sqrt2Lower = 1_414_213;
assert(sqrt2Lower ** 2 < 2 * scale ** 2 && (sqrt2Lower + 1) ** 2 > 2 * scale ** 2);
assert(Number.isSafeInteger((2 * grid * scale + 1) ** 2));
assert(Number.isSafeInteger(60 * 6 * 3 * grid ** 2 * (2 * grid * scale + 1)));
const edgeUpper = [];
const edgeSqrt2 = [];
for (let q = 0; q <= 3 * grid ** 2; q++) {
  const m = Math.floor(Math.sqrt(q / 2));
  const n = q * scale ** 2;
  let lower = Math.floor(Math.sqrt(n));
  while (lower ** 2 > n) lower--;
  while ((lower + 1) ** 2 <= n) lower++;
  edgeSqrt2[q] = 2 * m ** 2 === q ? q * m : 0;
  edgeUpper[q] = edgeSqrt2[q] ? 0 : q * (lower + Number(lower ** 2 < n));
}

function permutations(labels) {
  if (!labels.length) return [[]];
  return labels.flatMap((first, i) =>
    permutations(labels.filter((_, j) => i !== j)).map((tail) => [first, ...tail]),
  );
}

const edges = [];
for (let a = 0; a < 6; a++) {
  for (let b = a + 1; b < 6; b++) edges.push([3 * a, 3 * b]);
}
const tours = permutations([1, 2, 3, 4, 5])
  .filter((order) => order[0] < order[4])
  .map((order) => {
    const cycle = [0, ...order];
    return cycle.map((v, i) => {
      const w = cycle[(i + 1) % 6];
      return edges.findIndex(([a, b]) => a === 3 * Math.min(v, w) && b === 3 * Math.max(v, w));
    });
  });
assert.equal(tours.length, 60);
const through = edges.map((_, e) => tours.filter((tour) => tour.includes(e)));
const groups = tours.map((tour) => [tour]).concat(through);
for (let e = 0; e < edges.length; e++) {
  for (let f = e + 1; f < edges.length; f++) {
    groups.push(through[e].filter((tour) => tour.includes(f)));
  }
}
const candidates = groups.map((group) => {
  assert(group.length > 0);
  const weights = edges.map((_, e) => group.filter((tour) => tour.includes(e)).length);
  const indices = weights.flatMap((weight, e) => weight ? [e] : []);
  return { target: 8 * grid ** 3 * group.length, indices, weights };
});

export function split(box) {
  let axis = 0;
  for (let i = 1; i < 18; i++) {
    if (box.hi[i] - box.lo[i] > box.hi[axis] - box.lo[axis]) axis = i;
  }
  if (box.hi[axis] - box.lo[axis] < 2) return [];
  const midpoint = (box.hi[axis] + box.lo[axis]) / 2;
  const leftHi = box.hi.slice();
  const rightLo = box.lo.slice();
  leftHi[axis] = rightLo[axis] = midpoint;
  return [
    { lo: box.lo, hi: leftHi, path: box.path + "0" },
    { lo: rightLo, hi: box.hi, path: box.path + "1" },
  ];
}

export function boxAt(pattern, path) {
  const lo = Array(18).fill(0);
  const hi = Array(18).fill(grid);
  patterns[pattern].forEach(([a, b], axis) => {
    hi[3 * a + axis] = 0;
    lo[3 * b + axis] = grid;
  });
  let box = { lo, hi, path: "" };
  for (const bit of path) {
    assert(bit === "0" || bit === "1");
    box = split(box)[Number(bit)];
    assert(box, "Invalid box path");
  }
  return box;
}

export function certify(box, only) {
  const free = box.lo.map((_, v) => v).filter((v) => box.hi[v] !== box.lo[v]);
  const point = box.lo.slice();
  const lengthUpper = new Float64Array(edges.length);
  const lengthSqrt2 = new Int32Array(edges.length);
  const live = only === undefined ? candidates.map((_, i) => i) : [only];
  const count = 2 ** free.length;
  let alive = live.length;
  let corners = 0;
  for (let s = 0; s < count && alive; s++) {
    const mask = (2593 * s) & (count - 1);
    for (let bit = 0; bit < free.length; bit++) {
      const v = free[bit];
      point[v] = mask & (1 << bit) ? box.hi[v] : box.lo[v];
    }
    let repeated = false;
    for (let e = 0; e < edges.length; e++) {
      const [a, b] = edges[e];
      const q = (point[a] - point[b]) ** 2 + (point[a + 1] - point[b + 1]) ** 2 +
        (point[a + 2] - point[b + 2]) ** 2;
      lengthUpper[e] = edgeUpper[q];
      lengthSqrt2[e] = edgeSqrt2[q];
      if (q === 0) repeated = true;
    }
    corners++;
    let survivors = 0;
    for (let i = 0; i < alive; i++) {
      const index = live[i];
      const { target, indices, weights } = candidates[index];
      let margin = target;
      let upper = 0;
      for (let j = 0; j < indices.length; j++) {
        const e = indices[j];
        margin -= weights[e] * lengthSqrt2[e];
        upper += weights[e] * lengthUpper[e];
      }
      if ((margin > 0 && upper <= margin * sqrt2Lower) ||
          (repeated && margin === 0 && upper === 0)) live[survivors++] = index;
    }
    alive = survivors;
  }
  return { candidate: alive ? live[0] : null, corners };
}

export function cover(task, deadline, boxLimit) {
  const pending = [boxAt(task.pattern, task.path)];
  const certificates = [];
  const stalled = [];
  let corners = 0;
  let checked = 0;
  while (pending.length && checked < boxLimit && Date.now() < deadline) {
    const box = pending.pop();
    const check = certify(box);
    checked++;
    corners += check.corners;
    if (check.candidate !== null) {
      certificates.push([box.path, check.candidate]);
      continue;
    }
    const children = split(box);
    if (children.length) pending.push(children[1], children[0]);
    else stalled.push(box.path);
  }
  const unfinished = pending.map((box) => box.path);
  return { n: 6, ...task, checked, corners, certificates, stalled, unfinished,
    status: stalled.length || unfinished.length ? "PARTIAL" : "COVERED" };
}

// Held–Karp visits every subset and possible endpoint, yielding the exact minimum
// for integer input costs and the numerical minimum for floating-point input.
export function shortest(n, weights, work = new Float64Array((1 << (n - 1)) * n)) {
  const full = (1 << (n - 1)) - 1;
  for (let mask = 1; mask <= full; mask++) {
    for (let ends = mask; ends; ends &= ends - 1) {
      const endBit = ends & -ends;
      const end = 32 - Math.clz32(endBit);
      const rest = mask ^ endBit;
      let best = rest ? Infinity : weights[end];
      for (let previous = rest; previous; previous &= previous - 1) {
        const v = 32 - Math.clz32(previous & -previous);
        best = Math.min(best, work[rest * n + v] + weights[v * n + end]);
      }
      work[mask * n + end] = best;
    }
  }
  let best = Infinity;
  for (let v = 1; v < n; v++) best = Math.min(best, work[full * n + v] + weights[v * n]);
  return best;
}

const searchGrid = 64;
const witnessScale = 100_000;
const qLimit = 3 * searchGrid ** 2;
const sqrt2Upper = 141_422;
assert((sqrt2Upper - 1) ** 2 < 2 * witnessScale ** 2 && sqrt2Upper ** 2 > 2 * witnessScale ** 2);
assert(Number.isSafeInteger(8 * qLimit * 2 * searchGrid * witnessScale));
const floatCosts = [];
const lowerCosts = [];
for (let q = 0; q <= qLimit; q++) {
  const n = q * witnessScale ** 2;
  let lower = Math.floor(Math.sqrt(n));
  while (lower ** 2 > n) lower--;
  while ((lower + 1) ** 2 <= n) lower++;
  floatCosts[q] = q * Math.sqrt(q) / searchGrid ** 3;
  lowerCosts[q] = q * lower;
}
const witnessLimit = 8 * searchGrid ** 3 * sqrt2Upper;

function evaluate(points, n, weights, work, table, requireDistinct = false) {
  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      const i = 3 * a;
      const j = 3 * b;
      const q = (points[i] - points[j]) ** 2 + (points[i + 1] - points[j + 1]) ** 2 +
        (points[i + 2] - points[j + 2]) ** 2;
      if (q === 0 && requireDistinct) return -Infinity;
      weights[a * n + b] = weights[b * n + a] = table[q];
    }
  }
  return shortest(n, weights, work);
}

export function exactWitness(points, n) {
  assert(points.length === 3 * n && points.every((x) => Number.isInteger(x) && x >= 0 && x <= searchGrid));
  const lower = evaluate(points, n, new Float64Array(n ** 2), undefined, lowerCosts, true);
  return lower > witnessLimit ? { lower, upperThreshold: witnessLimit, denominator: searchGrid ** 3 * witnessScale } : null;
}

export function explore(task, deadline, restartLimit) {
  const { n, seed, family } = task;
  const weights = new Float64Array(n ** 2);
  const work = new Float64Array((1 << (n - 1)) * n);
  let state = seed >>> 0;
  const rand = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 2 ** 32;
  };
  const corners = [[0, 0, 0], [0, 64, 64], [64, 0, 64], [64, 64, 0]];
  let best = null;
  let evaluations = 0;
  let restarts = 0;
  let witness = null;
  const score = (points) => {
    evaluations++;
    return evaluate(points, n, weights, work, floatCosts, true);
  };
  const observe = (cost, points) => {
    if (Number.isFinite(cost) && (!best || cost > best.cost)) {
      best = { cost, grid: searchGrid, coordinates: points.slice() };
      if (cost > threshold) {
        const certificate = exactWitness(points, n);
        if (certificate) witness = { ...best, certificate };
      }
    }
  };
  while (!witness && restarts < restartLimit && Date.now() < deadline) {
    const anchor = Math.floor(rand() * 4);
    const points = Array.from({ length: 3 * n }, (_, i) => {
      if (family === "uniform") return Math.floor(rand() * 65);
      if (family === "boundary") return rand() < 0.7 ? 64 * Math.floor(rand() * 2) : Math.floor(rand() * 65);
      const point = Math.floor(i / 3);
      const corner = corners[point < 4 ? point : family === "single-corner" ? anchor : (anchor + point - 4) % 4];
      const offset = Math.floor(rand() * (point < 4 ? 4 : 9));
      return corner[i % 3] === 0 ? offset : 64 - offset;
    });
    restarts++;
    let cost = score(points);
    observe(cost, points);
    for (let step = 0; step < 256 && !witness; step++) {
      if (step % 16 === 0 && Date.now() >= deadline) break;
      const coordinate = Math.floor(rand() * points.length);
      const old = points[coordinate];
      const radius = Math.max(1, 16 - (step >> 4));
      const next = Math.max(0, Math.min(64, old + Math.floor(rand() * (2 * radius + 1)) - radius));
      if (next === old) continue;
      points[coordinate] = next;
      const nextCost = score(points);
      observe(nextCost, points);
      const temperature = 0.06 * (1 - step / 256);
      if (nextCost >= cost || rand() < Math.exp((nextCost - cost) / temperature)) cost = nextCost;
      else points[coordinate] = old;
    }
  }
  return { ...task, status: witness ? "COUNTEREXAMPLE" : "SAMPLED", restarts, evaluations, best, witness };
}
