'use strict';
// Exact checks for the independence polynomials of GP(n,2).
const assert = require('node:assert/strict');

// ---- transfer matrix and characteristic polynomial ----
// Polynomials in x are BigInt arrays, lowest degree first.
const padd = (a, b, c = 1n) => Array.from({ length: Math.max(a.length, b.length) },
  (_, i) => (a[i] || 0n) + c * (b[i] || 0n));
const pmul = (a, b) => {
  const r = Array(a.length + b.length - 1).fill(0n);
  a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; }));
  return r;
};
const trim = (a) => { let n = a.length; while (n > 1 && a[n - 1] === 0n) n--; return a.slice(0, n); };

// State (o, a, b): outer vertex i, inner vertices i and i-1 are chosen or not.
const states = [];
for (const o of [0, 1]) for (const a of [0, 1]) for (const b of [0, 1]) if (!(o && a)) states.push([o, a, b]);
const T = states.map(([o, a, b]) => states.map(([o2, a2, b2]) =>
  (b2 !== a || (o && o2) || (b && a2) ? [0n] : o2 + a2 ? [0n, 1n] : [1n])));
const matmul = (A, B) => A.map((r) => B[0].map((_, j) =>
  trim(r.reduce((s, x, k) => padd(s, pmul(x, B[k][j])), [0n]))));
const trace = (A) => trim(A.reduce((s, r, i) => padd(s, r[i]), [0n]));

const powers = [null, T];
for (let n = 2; n <= 11; n++) powers.push(matmul(powers[n - 1], T));

// Newton's identities give the characteristic polynomial from the traces.
const c = [[1n]];
for (let k = 1; k <= states.length; k++) {
  let s = [0n];
  for (let i = 1; i <= k; i++) s = padd(s, pmul(c[k - i], trace(powers[i])));
  c.push(trim(s.map((v) => { assert.equal(v % BigInt(k), 0n); return -v / BigInt(k); })));
}
// t^6 - t^5 - x t^4 - (x+2x^2) t^3 - (2x^2+3x^3) t^2 - (x^3+x^4) t
assert.deepEqual(c, [[1n], [-1n], [0n, -1n], [0n, -1n, -2n], [0n, 0n, -2n, -3n], [0n, 0n, 0n, -1n, -1n], [0n]]);

function brute(n) { // independence polynomial of GP(n,2) by deletion
  const adj = Array(2 * n).fill(0);
  const e = (u, v) => { adj[u] |= 1 << v; adj[v] |= 1 << u; };
  for (let i = 0; i < n; i++) { e(i, (i + 1) % n); e(i, n + i); e(n + i, n + (i + 2) % n); }
  const memo = new Map([[0, [1n]]]);
  const go = (S) => {
    if (memo.has(S)) return memo.get(S);
    const v = 31 - Math.clz32(S);
    const R = S & ~(1 << v);
    const r = trim(padd(go(R), [0n, ...go(R & ~adj[v])]));
    memo.set(S, r);
    return r;
  };
  return go(2 ** (2 * n) - 1);
}
for (let n = 5; n <= 11; n++) assert.deepEqual(trace(powers[n]), brute(n));
console.log('Transfer matrix agrees with direct computation for n = 5 to 11.');

// ---- certified eigenvalues on a vertical segment ----
// Complex numbers are pairs of integers over the common denominator S.
const S = 10n ** 18n;
const fix = (v) => BigInt(Math.round(v * 1e9)) * 10n ** 9n;
const abs = (v) => (v < 0n ? -v : v);
function isqrt(n) {
  if (n < 2n) return n;
  let x = 1n << BigInt((n.toString(2).length + 1) >> 1);
  for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; }
}
// Rounded products carry an error radius: a ball is {re, im, r}.
const ball = (re, im = 0n, r = 0n) => ({ re, im, r });
const up = (z) => isqrt(z.re * z.re + z.im * z.im) + 1n; // at least |centre|
const add = (a, b) => ball(a.re + b.re, a.im + b.im, a.r + b.r);
const neg = (a) => ball(-a.re, -a.im, a.r);
const mul = (a, b) => ball((a.re * b.re - a.im * b.im) / S, (a.re * b.im + a.im * b.re) / S,
  (up(a) * b.r + up(b) * a.r + a.r * b.r) / S + 3n);
const scale = (a, k) => ball(a.re * k, a.im * k, a.r * k);
const hi = (z) => up(z) + z.r;
const lo = (z) => { const v = isqrt(z.re * z.re + z.im * z.im) - z.r; return v > 0n ? v : 0n; };

function p(x, t) { // the quintic factor, by Horner in t
  const x2 = mul(x, x); const x3 = mul(x2, x); const x4 = mul(x3, x);
  const coeff = [ball(-S), neg(x), neg(add(x, scale(x2, 2n))),
    neg(add(scale(x2, 2n), scale(x3, 3n))), neg(add(x3, x4))];
  return coeff.reduce((s, a) => add(mul(s, t), a), ball(S));
}

function approximate(re, im, start) { // Durand-Kerner in floating point; not trusted
  const m = ([a, b], [u, v]) => [a * u - b * v, a * v + b * u];
  const d = ([a, b], [u, v]) => { const q = u * u + v * v; return [(a * u + b * v) / q, (b * u - a * v) / q]; };
  const x = [re, im]; const x2 = m(x, x); const x3 = m(x2, x); const x4 = m(x3, x);
  const co = [[1, 0], [-1, 0], [-x[0], -x[1]], [-x[0] - 2 * x2[0], -x[1] - 2 * x2[1]],
    [-2 * x2[0] - 3 * x3[0], -2 * x2[1] - 3 * x3[1]], [-x3[0] - x4[0], -x3[1] - x4[1]]];
  const z = start || [0, 1, 2, 3, 4].map((k) => [Math.cos(1.3 * k + 0.4), Math.sin(1.3 * k + 0.4)]);
  for (let it = 0; it < 300; it++) for (let i = 0; i < 5; i++) {
    let q = [1, 0];
    for (let j = 0; j < 5; j++) if (j !== i) q = m(q, [z[i][0] - z[j][0], z[i][1] - z[j][1]]);
    const w = d(co.reduce((s, a) => { const r = m(s, z[i]); return [r[0] + a[0], r[1] + a[1]]; }, [0, 0]), q);
    z[i] = [z[i][0] - w[0], z[i][1] - w[1]];
  }
  return z;
}

// Discs |t - z_i| <= 5 |p(z_i)| / prod |z_i - z_j| contain all five roots (B. T. Smith, 1970).
// If they are pairwise disjoint, each contains exactly one, for every x in the ball.
function discs(x, z) {
  const c5 = z.map(([a, b]) => ball(fix(a), fix(b)));
  const out = c5.map((zi, i) => {
    let den = S;
    c5.forEach((zj, j) => { if (j !== i) den = den * lo(add(zi, neg(zj))) / S; });
    return ball(zi.re, zi.im, 5n * hi(p(x, zi)) * S / den + 1n);
  });
  for (let i = 0; i < 5; i++) for (let j = 0; j < i; j++) assert(disjoint(out[i], out[j]));
  return out;
}
const disjoint = (a, b) => isqrt((a.re - b.re) ** 2n + (a.im - b.im) ** 2n) > a.r + b.r;

const RE = -0.75; const Y0 = 0.04; const Y1 = 0.09; const PIECES = 200;
const at = (y, r = 0) => ball(fix(RE), fix(y), fix(r));
let z = approximate(RE, Y0);
const startDiscs = discs(at(Y0), z);
let prev = startDiscs;
for (let k = 0; k < PIECES; k++) {
  const h = (Y1 - Y0) / PIECES;
  const y = Y0 + (k + 0.5) * h;
  z = approximate(RE, y, z.map((v) => v.slice()));
  const cur = discs(at(y, h / 2 + 1e-8), z);
  // consecutive pieces share an endpoint, so this keeps the labels consistent
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (i !== j) assert(disjoint(prev[i], cur[j]));
  prev = cur;
}
z = approximate(RE, Y1, z.map((v) => v.slice()));
const endDiscs = discs(at(Y1), z);
for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (i !== j) assert(disjoint(prev[i], endDiscs[j]));

function dominant(d) { // index of the disc beating all others in modulus
  const i = d.findIndex((a, k) => d.every((b, l) => k === l || lo(a) > hi(b)));
  assert(i >= 0);
  return i;
}
const a = dominant(startDiscs);
const b = dominant(endDiscs);
assert.notEqual(a, b);
// all five moduli differ at the starting point
for (let i = 0; i < 5; i++) for (let j = 0; j < i; j++) {
  assert(lo(startDiscs[i]) > hi(startDiscs[j]) || lo(startDiscs[j]) > hi(startDiscs[i]));
}
const show = (d) => d.map((v) => (Number(up(v)) / 1e18).toFixed(6)).join(', ');
console.log(`Moduli at -3/4 + ${Y0}i: ${show(startDiscs)}`);
console.log(`Moduli at -3/4 + ${Y1}i: ${show(endDiscs)}`);
console.log(`The dominant eigenvalue changes from branch ${a + 1} to branch ${b + 1} on this segment.`);
