'use strict';
// Exact checks for small graphs. Polynomials are arrays, highest degree first.
const assert = require('node:assert/strict');

const SCALE = 15; // clears the cycle weights 2/3 and 4/15 on at most six vertices
const WEIGHT = { 4: 10, 6: 4 }; // 15 * 2/3 and 15 * 4/15

function add(a, b, c) {
  const r = a.slice();
  const off = a.length - b.length;
  b.forEach((x, i) => { r[off + i] += c * x; });
  return r;
}

function matching(adj, S, memo = new Map()) {
  if (!S) return [1];
  if (memo.has(S)) return memo.get(S);
  const v = 31 - Math.clz32(S);
  const R = S & ~(1 << v);
  let p = [...matching(adj, R, memo), 0];
  for (let w = 0; w < v; w++) {
    if (R >> w & 1 && adj[v] >> w & 1) p = add(p, matching(adj, R & ~(1 << w), memo), -1);
  }
  memo.set(S, p);
  return p;
}

// Even cycles as [vertex mask, length], each listed once. At most six vertices,
// so two disjoint even cycles cannot occur.
function evenCycles(adj, n) {
  const out = [];
  const go = (start, second, u, mask, len) => {
    for (let w = start + 1; w < n; w++) {
      if (!(adj[u] >> w & 1) || mask >> w & 1) continue;
      const m = mask | 1 << w;
      if (len >= 2 && second < w && (len + 1) % 2 === 0 && adj[w] >> start & 1) out.push([m, len + 1]);
      go(start, second < 0 ? w : second, w, m, len + 1);
    }
  };
  for (let s = 0; s < n; s++) go(s, -1, s, 1 << s, 1);
  return out;
}

function averaged(adj, n) { // 15 times the averaged polynomial
  const all = (1 << n) - 1;
  let p = matching(adj, all).map((x) => SCALE * x);
  for (const [m, len] of evenCycles(adj, n)) p = add(p, matching(adj, all & ~m), -WEIGHT[len]);
  return p;
}

function permutations(n) {
  if (!n) return [[]];
  return permutations(n - 1).flatMap((p) =>
    Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
}

function labelDeterminant(adj, n, label) { // det(xI + iX), by Faddeev-LeVerrier on X
  const X = Array.from({ length: n }, (_, u) => Array.from({ length: n }, (_, v) =>
    adj[u] >> v & 1 ? (label[u] < label[v] ? 1 : -1) : 0));
  let M = X.map((r) => r.map(() => 0));
  let c = 1;
  const out = [1];
  for (let k = 1; k <= n; k++) {
    M = M.map((r, i) => r.map((_, j) =>
      X[i].reduce((s, x, l) => s + x * M[l][j], 0) + (i === j ? c : 0)));
    let trace = 0;
    for (let i = 0; i < n; i++) for (let l = 0; l < n; l++) trace += X[i][l] * M[l][i];
    c = -trace / k;
    assert(Number.isInteger(c));
    // odd coefficients of a skew-symmetric matrix vanish
    if (k % 2) assert(c === 0);
    out.push(k % 2 ? 0 : (k % 4 === 0 ? c : -c));
  }
  return out;
}

const trim = (p) => { let i = 0; while (i < p.length && p[i] === 0n) i++; return p.slice(i); };
function sturm(poly) {
  const p = poly.map(BigInt);
  const d = p.length - 1;
  const chain = [p, p.slice(0, -1).map((x, i) => x * BigInt(d - i))];
  for (;;) {
    let a = chain.at(-2).slice();
    const b = chain.at(-1);
    if (b.length === 1) break;
    while (a.length >= b.length) {
      const lead = a[0];
      const m = b[0] < 0n ? -b[0] : b[0];
      const q = b[0] < 0n ? -lead : lead;
      a = a.map((x, i) => x * m - (i < b.length ? q * b[i] : 0n)).slice(1);
    }
    a = trim(a);
    if (!a.length) break;
    chain.push(a.map((x) => -x));
  }
  return chain;
}
const sign = (x) => (x > 0n ? 1 : x < 0n ? -1 : 0);
function valueSign(p, num, den) {
  let r = 0n;
  let power = 1n;
  for (const c of p) { r = r * num + c * power; power *= den; }
  return sign(r);
}
const changes = (s) => s.filter(Boolean).reduce((c, x, i, a) => c + (i && x !== a[i - 1] ? 1 : 0), 0);
const atPlus = (ch) => changes(ch.map((p) => sign(p[0])));
const atMinus = (ch) => changes(ch.map((p) => sign(p[0]) * (p.length % 2 ? 1 : -1)));
function above(ch, num, den) { // distinct roots greater than num/den
  assert(valueSign(ch[0], num, den) !== 0);
  return changes(ch.map((p) => valueSign(p, num, den))) - atPlus(ch);
}
function realRooted(ch) {
  // degree minus deg gcd(p, p') is the number of distinct complex roots
  return atMinus(ch) - atPlus(ch) === ch[0].length - ch.at(-1).length;
}

// A rational q above every root of the first polynomial and below a root of the second.
function separates(first, second, n) {
  let lo = 1n;
  let hi = BigInt(7 * n + 1);
  let den = 7n;
  for (let step = 0; step < 60; step++) {
    const mid = lo + hi;
    den *= 2n; lo *= 2n; hi *= 2n;
    const a = above(first, mid, den);
    if (a === 0 && above(second, mid, den) > 0) return true;
    if (a) lo = mid; else hi = mid;
  }
  return false;
}

function connected(adj, n) {
  let seen = 1;
  for (let i = 0; i < n; i++) for (let v = 0; v < n; v++) if (seen >> v & 1) seen |= adj[v];
  return seen === (1 << n) - 1;
}

function graph(n, edges) {
  const adj = Array(n).fill(0);
  for (const [u, v] of edges) { adj[u] |= 1 << v; adj[v] |= 1 << u; }
  return adj;
}

function check(adj, n, perms) {
  const formula = averaged(adj, n);
  const sum = Array(n + 1).fill(0);
  for (const p of perms) labelDeterminant(adj, n, p).forEach((x, i) => { sum[i] += x; });
  sum.forEach((x, i) => assert.equal(SCALE * x, perms.length * formula[i]));
  const A = sturm(formula);
  assert(realRooted(A));
  const degree = Math.max(...adj.map((m) => m.toString(2).replaceAll('0', '').length));
  if (degree >= 2) {
    const bound = (2 / Math.PI) * (Math.sqrt(degree - 1) + 1) ** 2;
    assert.equal(above(A, BigInt(Math.floor(bound * 1e6) - 1), 1000000n), 0);
  }
  if (!connected(adj, n)) return 'disconnected';
  const M = matching(adj, (1 << n) - 1);
  if (!evenCycles(adj, n).length) {
    assert.deepEqual(formula, M.map((x) => SCALE * x));
    return 'equal';
  }
  assert(separates(sturm(M), A, n));
  return 'strict';
}

function main() {
  // The Sturm test itself must reject x^4 + 1 and accept (x^2 - 1)^2.
  assert(!realRooted(sturm([1, 0, 0, 0, 1])));
  assert(realRooted(sturm([1, 0, -2, 0, 1])));
  const count = { disconnected: 0, equal: 0, strict: 0 };
  for (let n = 2; n <= 5; n++) {
    const pairs = [];
    for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) pairs.push([u, v]);
    const perms = permutations(n);
    for (let m = 0; m < 1 << pairs.length; m++) {
      count[check(graph(n, pairs.filter((_, i) => m >> i & 1)), n, perms)]++;
    }
  }
  console.log(`All labelled graphs on 2 to 5 vertices: ${JSON.stringify(count)}`);
  const cycle = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 5]];
  const six = {
    C6: cycle,
    prism: [[0, 1], [1, 2], [0, 2], [3, 4], [4, 5], [3, 5], [0, 3], [1, 4], [2, 5]],
    'K3,3': [0, 1, 2].flatMap((u) => [3, 4, 5].map((v) => [u, v])),
    K6: [0, 1, 2, 3, 4].flatMap((u) => [1, 2, 3, 4, 5].filter((v) => v > u).map((v) => [u, v])),
  };
  const perms = permutations(6);
  for (const [name, edges] of Object.entries(six)) {
    assert.equal(check(graph(6, edges), 6, perms), 'strict');
    console.log(`${name}: average, real roots, comparison and degree bound checked`);
  }
}
main();
