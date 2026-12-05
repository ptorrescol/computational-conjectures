import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Independently replay the certificate format written by university job 42515.
const input = process.argv[2];
assert(input, "Pass the extracted results/42515 directory");
const contacts = [
  [1, 1, 1], [1, 1, 2], [1, 1, 15], [1, 2, 3],
  [1, 8, 15], [1, 2, 8], [1, 8, 22], [1, 15, 29],
];
const edges = [];
for (let a = 0; a < 6; a++) {
  for (let b = a + 1; b < 6; b++) edges.push([a, b]);
}
const tours = [];
function appendTour(order) {
  if (order.length === 6) {
    if (order[1] > order[5]) return;
    const adjacent = new Set(order.map((a, i) => {
      const b = order[(i + 1) % 6];
      return 6 * Math.min(a, b) + Math.max(a, b);
    }));
    tours.push(edges.map(([a, b]) => Number(adjacent.has(6 * a + b))));
    return;
  }
  for (let p = 1; p < 6; p++) {
    if (!order.includes(p)) appendTour([...order, p]);
  }
}
appendTour([0]);
assert.equal(tours.length, 60);
const through = edges.map((_, e) => tours.filter((tour) => tour[e]));
const groups = tours.map((tour) => [tour]).concat(through);
for (let e = 0; e < edges.length; e++) {
  for (let f = e + 1; f < edges.length; f++) {
    groups.push(tours.filter((tour) => tour[e] && tour[f]));
  }
}
const scale = 10_000_000n;
function floorRoot(n) {
  let low = 0n;
  let high = 1n;
  while (high * high <= n) high *= 2n;
  while (high - low > 1n) {
    const mid = (low + high) / 2n;
    if (mid * mid <= n) low = mid;
    else high = mid;
  }
  return low;
}
const root2 = Number(floorRoot(2n * scale * scale));
const terms = Array.from({ length: 193 }, (_, q) => {
  for (let m = 0; 2 * m ** 2 <= q; m++) {
    if (2 * m ** 2 === q) return [q * m, 0];
  }
  const n = BigInt(q) ** 3n * scale ** 2n;
  const floor = floorRoot(n);
  return [0, Number(floor * floor === n ? floor : floor + 1n)];
});
assert(Number.isSafeInteger(60 * 6 * 193 * 14 * Number(scale)));
assert(Number.isSafeInteger(60 * 8 ** 4 * root2));
const weights = groups.map((group) => ({
  target: 8 ** 4 * group.length,
  edges: edges.flatMap(([a, b], e) => {
    const w = group.reduce((sum, tour) => sum + tour[e], 0);
    return w ? [[3 * a, 3 * b, w]] : [];
  }),
}));

function box(pattern, path) {
  const lo = Array(18).fill(0);
  const hi = Array(18).fill(8);
  for (const [axis, pair] of contacts[pattern].entries()) {
    hi[3 * Math.floor(pair / 6) + axis] = 0;
    lo[3 * (pair % 6) + axis] = 8;
  }
  for (const bit of path) {
    const widths = hi.map((upper, i) => upper - lo[i]);
    const longest = Math.max(...widths);
    const axis = widths.indexOf(longest);
    assert(longest >= 2 && (bit === "0" || bit === "1"));
    const mid = (hi[axis] + lo[axis]) / 2;
    if (bit === "0") hi[axis] = mid;
    else lo[axis] = mid;
  }
  return { lo, hi };
}

function checkCorners({ lo, hi }, certificate) {
  const p = lo.slice();
  const free = lo.flatMap((lower, i) => lower === hi[i] ? [] : [i]);
  for (let corner = 0; corner < 2 ** free.length; corner++) {
    for (let bit = 0; bit < free.length; bit++) {
      const i = free[bit];
      p[i] = (corner >> bit) & 1 ? hi[i] : lo[i];
    }
    let remaining = certificate.target;
    let upper = 0;
    for (const [a, b, weight] of certificate.edges) {
      const q = (p[a] - p[b]) ** 2 + (p[a + 1] - p[b + 1]) ** 2 + (p[a + 2] - p[b + 2]) ** 2;
      remaining -= weight * terms[q][0];
      upper += weight * terms[q][1];
    }
    if (remaining > 0 && upper <= remaining * root2) continue;
    assert.equal(remaining, 0);
    assert.equal(upper, 0);
    assert(new Set(Array.from({ length: 6 }, (_, i) => p.slice(3 * i, 3 * i + 3).join(","))).size < 6);
  }
}

let count = 0;
for (let pattern = 0; pattern < contacts.length; pattern++) {
  for (let i = 0; i < 64; i++) {
    const root = i.toString(2).padStart(6, "0");
    const id = `6-${pattern}-${root}`;
    const report = JSON.parse(readFileSync(join(input, "tasks", id + ".json"), "utf8"));
    assert(report.id === id && report.n === 6 && report.pattern === pattern && report.path === root);
    assert(report.status === "COVERED" && !report.stalled.length && !report.unfinished.length);
    const prefix = report.certificates.slice().sort(([a], [b]) => a.localeCompare(b));
    const span = (bits) => parseInt(bits.padEnd(36, "0"), 2);
    let next = span(root);
    for (const [path, index] of prefix) {
      assert(path.startsWith(root) && path.length <= 36 && /^[01]+$/.test(path));
      assert.equal(span(path), next, `Gap or overlap in ${id}`);
      assert(Number.isInteger(index) && weights[index]);
      checkCorners(box(pattern, path), weights[index]);
      next += 2 ** (36 - path.length);
      count++;
    }
    assert.equal(next, span(root) + 2 ** 30, `Incomplete coverage in ${id}`);
  }
}
console.log(`Independently replayed ${count} leaves across all eight contact patterns.`);
