import assert from "node:assert/strict";

export const n = 7;
const options = new URL(import.meta.url).searchParams;
export const grid = Number(options.get("grid") ?? 32);
assert(grid === 16 || grid === 32);
const tetraRadius = grid === 16 ? 1 : 8;
const threshold = 8 * Math.SQRT2;
const scale = 1_000_000;
const root2Lower = 1_414_213;
const root2Upper = 1_414_214;
const edgeScale = 8 * grid ** 3;
assert(root2Lower ** 2 < 2 * scale ** 2 && root2Upper ** 2 > 2 * scale ** 2);
assert(Number.isSafeInteger((2 * grid * scale + 1) ** 2));
assert(Number.isSafeInteger(360 * n * 3 * grid ** 2 * (2 * grid * scale + 1)));
assert(Number.isSafeInteger(360 * edgeScale * root2Upper));

export const patterns = [
  [[0, 1], [0, 1], [0, 1]], [[0, 1], [0, 1], [0, 2]],
  [[0, 1], [0, 1], [2, 3]], [[0, 1], [0, 2], [0, 3]],
  [[0, 1], [1, 2], [2, 3]], [[0, 1], [0, 2], [1, 2]],
  [[0, 1], [1, 2], [3, 4]], [[0, 1], [2, 3], [4, 5]],
];
const edges = [];
for (let a = 0; a < n; a++) {
  for (let b = a + 1; b < n; b++) edges.push([3 * a, 3 * b]);
}
const edgeCount = edges.length;
const left = edges.map(([a]) => a);
const right = edges.map(([, b]) => b);
const tails = [];
function appendTour(order) {
  if (order.length === n) {
    if (order[1] > order[n - 1]) return;
    const tail = order.map((a, i) => {
      const b = order[(i + 1) % n];
      return edges.findIndex(([u, v]) => u === 3 * Math.min(a, b) && v === 3 * Math.max(a, b));
    });
    tails.push(tail);
    return;
  }
  for (let i = 1; i < n; i++) {
    if (!order.includes(i)) appendTour([...order, i]);
  }
}
appendTour([0]);
assert.equal(tails.length, 360);

function candidate(group) {
  const weights = new Int16Array(edgeCount);
  for (const tour of group) for (const e of tour) weights[e]++;
  const active = edges.flatMap((_, e) => weights[e] ? [e] : []);
  return { size: group.length, target: edgeScale * group.length, weights, active };
}
const candidates = tails.map((tour) => candidate([tour]));
const containing = edges.map((_, e) => tails.filter((tour) => tour.includes(e)));
for (let e = 0; e < edgeCount; e++) candidates.push(candidate(containing[e]));
for (let e = 0; e < edgeCount; e++) {
  for (let f = e + 1; f < edgeCount; f++) {
    const pair = containing[e].filter((tour) => tour.includes(f));
    if (pair.length) candidates.push(candidate(pair));
  }
}
for (let e = 0; e < edgeCount; e++) {
  for (let f = e + 1; f < edgeCount; f++) {
    const pair = containing[e].filter((tour) => tour.includes(f));
    for (let g = f + 1; g < edgeCount; g++) {
      const triple = pair.filter((tour) => tour.includes(g));
      if (triple.length) candidates.push(candidate(triple));
    }
  }
}

const radicals = [];
const upper = [];
const lower = [];
const numeric = [];
for (let q = 0; q <= 3 * grid ** 2; q++) {
  const a = Math.floor(Math.sqrt(q / 2));
  const scaled = q * scale ** 2;
  let floor = Math.floor(Math.sqrt(scaled));
  while (floor ** 2 > scaled) floor--;
  while ((floor + 1) ** 2 <= scaled) floor++;
  radicals[q] = 2 * a ** 2 === q ? q * a : 0;
  lower[q] = q * floor;
  upper[q] = radicals[q] ? 0 : q * (floor + Number(floor ** 2 < scaled));
  numeric[q] = q * Math.sqrt(q) / grid ** 3;
}

export function split(box) {
  let axis = 0;
  for (let i = 1; i < 3 * n; i++) {
    if (box.hi[i] - box.lo[i] > box.hi[axis] - box.lo[axis]) axis = i;
  }
  if (box.hi[axis] - box.lo[axis] <= 1) return [];
  const mid = (box.hi[axis] + box.lo[axis]) / 2;
  const leftHi = box.hi.slice();
  const rightLo = box.lo.slice();
  leftHi[axis] = rightLo[axis] = mid;
  return [
    { lo: box.lo, hi: leftHi, path: box.path + "0" },
    { lo: rightLo, hi: box.hi, path: box.path + "1" },
  ];
}

export function boxAt(pattern, path) {
  const lo = Array(3 * n).fill(0);
  const hi = Array(3 * n).fill(grid);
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

// Grid 16 replays the original radius. Grid 32 uses the quarter-cube lemma.
export function tetraZone(box) {
  let used = 0;
  for (let v = 0; v < 3 * n; v += 3) {
    let code = 0;
    for (let a = v; a < v + 3; a++) {
      code *= 2;
      if (box.lo[a] >= grid - tetraRadius) code++;
      else if (box.hi[a] > tetraRadius) return false;
    }
    used |= 1 << code;
  }
  return used === 105 || used === 150;
}

function squared(p, a, b) {
  return (p[a] - p[b]) ** 2 + (p[a + 1] - p[b + 1]) ** 2 + (p[a + 2] - p[b + 2]) ** 2;
}

function enclosure(box) {
  return edges.map(([a, b]) => {
    let sum = 0;
    for (let j = 0; j < 3; j++) {
      sum += Math.max(Math.abs(box.lo[a + j] - box.hi[b + j]),
        Math.abs(box.hi[a + j] - box.lo[b + j])) ** 2;
    }
    return sum;
  });
}

function passes(q, c, repeated, offset = 0) {
  let margin = c.target;
  let sum = 0;
  for (let i = 0; i < c.active.length; i++) {
    const e = c.active[i];
    const value = q[offset + e];
    margin -= c.weights[e] * radicals[value];
    sum += c.weights[e] * upper[value];
  }
  return (margin > 0 && sum <= margin * root2Lower) ||
    (repeated && margin === 0 && sum === 0);
}

function tourMinimum(q, table) {
  let best = Infinity;
  for (let j = 0; j < tails.length; j++) {
    const tour = tails[j];
    let sum = 0;
    for (let i = 0; i < n; i++) sum += table[q[tour[i]]];
    if (sum < best) best = sum;
  }
  return best;
}

function atCorner(box, free, mask, p) {
  for (let j = 0; j < free.length; j++) {
    const i = free[j];
    p[i] = mask & (1 << j) ? box.hi[i] : box.lo[i];
  }
}

function searchBox(box, deadline, { cache, seen }) {
  if (tetraZone(box)) return { kind: "tetra", corners: 0 };
  const maxima = enclosure(box);
  for (let id = 0; id < candidates.length; id++) {
    if (passes(maxima, candidates[id], false)) return { kind: "edge", id, corners: 0 };
  }
  const free = box.lo.flatMap((value, i) => value === box.hi[i] ? [] : [i]);
  const count = 2 ** free.length;
  const p = box.lo.slice();
  seen.fill(0, 0, count);
  let corners = 0;
  function lengths(mask) {
    const start = mask * edgeCount;
    if (!seen[mask]) {
      atCorner(box, free, mask, p);
      let repeated = false;
      for (let e = 0; e < edgeCount; e++) {
        const q = squared(p, left[e], right[e]);
        cache[start + e] = q;
        if (q === 0) repeated = true;
      }
      seen[mask] = repeated ? 2 : 1;
      corners++;
    }
    return start;
  }
  let live = candidates.map((_, id) => id);
  const probes = Math.min(count, 40);
  const worst = new Float64Array(candidates.length);
  let hardness = null;
  let outside = null;
  for (let s = 0; s < probes; s++) {
    const mask = (2593 * s) & (count - 1);
    const offset = lengths(mask);
    const q = cache.subarray(offset, offset + edgeCount);
    if (seen[mask] === 1) {
      const value = tourMinimum(q, numeric);
      atCorner(box, free, mask, p);
      if ((!outside || value > outside.cost) && !tetraZone({ lo: p, hi: p })) {
        outside = { cost: value, coordinates: p.slice() };
      }
      if (!hardness || value > hardness.cost) {
        hardness = { cost: value, coordinates: p.slice() };
        if (value > threshold && tourMinimum(q, lower) > edgeScale * root2Upper) {
          return { witness: hardness, corners };
        }
      }
    }
    live = live.filter((id) => {
      const c = candidates[id];
      if (!passes(cache, c, seen[mask] === 2, offset)) return false;
      let cost = 0;
      for (const e of c.active) cost += c.weights[e] * numeric[q[e]];
      worst[id] = Math.max(worst[id], cost / c.size);
      return true;
    });
    if (!live.length) return { hardness, outside, corners };
  }
  live.sort((a, b) => worst[a] - worst[b] || a - b);
  // This cap governs when to split, independently of exact acceptance.
  for (const id of live.slice(0, 64)) {
    let ok = true;
    for (let s = probes; s < count; s++) {
      if ((s & 1023) === 0 && Date.now() >= deadline) return { timedOut: true, hardness, outside, corners };
      const mask = (2593 * s) & (count - 1);
      const offset = lengths(mask);
      if (!passes(cache, candidates[id], seen[mask] === 2, offset)) {
        ok = false;
        break;
      }
    }
    if (ok) return { kind: "corners", id, outside, corners };
  }
  return { hardness, outside, corners };
}

export function verifyLeaf(box, kind, id, deadline = Infinity) {
  if (kind === "tetra") return tetraZone(box);
  assert(Number.isInteger(id) && candidates[id], "Invalid tour group");
  const c = candidates[id];
  if (kind === "edge") return passes(enclosure(box), c, false);
  assert.equal(kind, "corners");
  const free = box.lo.flatMap((value, i) => value === box.hi[i] ? [] : [i]);
  const p = box.lo.slice();
  for (let mask = 0; mask < 2 ** free.length; mask++) {
    if ((mask & 1023) === 0 && Date.now() >= deadline) return null;
    atCorner(box, free, mask, p);
    let remaining = c.target;
    let sum = 0;
    for (let j = 0; j < c.active.length; j++) {
      const e = c.active[j];
      const q = squared(p, left[e], right[e]);
      remaining -= c.weights[e] * radicals[q];
      sum += c.weights[e] * upper[q];
    }
    if (remaining > 0 && sum <= remaining * root2Lower) continue;
    if (remaining !== 0 || sum !== 0 || !edges.some(([a, b]) => squared(p, a, b) === 0)) return false;
  }
  return true;
}

export function verifyWitness(points) {
  assert(points.length === 3 * n && points.every((v) => Number.isInteger(v) && 0 <= v && v <= grid));
  const q = edges.map(([a, b]) => squared(points, a, b));
  const minimumLower = tourMinimum(q, lower);
  return q.includes(0) || minimumLower <= edgeScale * root2Upper ? null
    : { minimumLower, thresholdUpper: edgeScale * root2Upper, denominator: grid ** 3 * scale };
}

function distanceToTetrahedra(p) {
  const radii = [0, 0];
  for (let i = 0; i < p.length; i += 3) {
    const nearest = [grid, grid];
    for (let corner = 0; corner < 8; corner++) {
      const x = (corner >> 2) & 1;
      const y = (corner >> 1) & 1;
      const z = corner & 1;
      const d = Math.max(Math.abs(p[i] - grid * x), Math.abs(p[i + 1] - grid * y),
        Math.abs(p[i + 2] - grid * z));
      const parity = x ^ y ^ z;
      nearest[parity] = Math.min(nearest[parity], d);
    }
    radii[0] = Math.max(radii[0], nearest[0]);
    radii[1] = Math.max(radii[1], nearest[1]);
  }
  return Math.min(...radii) / grid;
}

export function cover(task, deadline, limit) {
  const pending = [boxAt(task.pattern, task.path)];
  const scratch = { cache: new Uint16Array(32_768 * edgeCount), seen: new Uint8Array(32_768) };
  const leaves = [];
  const gridLimit = [];
  const hardest = [];
  let processed = 0;
  let corners = 0;
  let witness = null;
  let bestOutside = null;
  while (pending.length && processed < limit && Date.now() < deadline) {
    const box = pending.pop();
    const outcome = searchBox(box, deadline, scratch);
    processed++;
    corners += outcome.corners;
    if (outcome.outside && (!bestOutside || outcome.outside.cost > bestOutside.cost)) {
      bestOutside = { path: box.path, ...outcome.outside,
        distanceToTetrahedra: distanceToTetrahedra(outcome.outside.coordinates) };
    }
    if (outcome.kind) {
      leaves.push([box.path, outcome.kind, outcome.id ?? null]);
      continue;
    }
    if (outcome.witness) {
      witness = { ...outcome.witness, certificate: verifyWitness(outcome.witness.coordinates) };
      assert(witness.certificate);
      pending.push(box);
      break;
    }
    if (outcome.timedOut) pending.push(box);
    else {
      const children = split(box);
      if (children.length) pending.push(children[1], children[0]);
      else gridLimit.push(box.path);
    }
    if (outcome.hardness) {
      const { coordinates } = outcome.hardness;
      const item = { path: box.path, terminal: !split(box).length, ...outcome.hardness,
        nearTetra: tetraZone({ lo: coordinates, hi: coordinates }),
        distanceToTetrahedra: distanceToTetrahedra(coordinates) };
      hardest.push(item);
      hardest.sort((a, b) => Number(b.terminal) - Number(a.terminal) || b.cost - a.cost);
      if (hardest.length > 12) hardest.pop();
    }
  }
  return { ...task, processed, corners, leaves, gridLimit, pending: pending.map((box) => box.path), hardest, bestOutside, witness,
    status: witness ? "COUNTEREXAMPLE" : pending.length || gridLimit.length ? "PARTIAL" : "COVERED" };
}
