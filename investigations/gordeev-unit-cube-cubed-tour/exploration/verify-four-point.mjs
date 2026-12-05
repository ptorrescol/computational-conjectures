import assert from "node:assert/strict";

// Coordinates are multiples of 1/4. The table gives a partition of each
// face-contact box and a fixed tour or fixed two-tour mean on each leaf.
const rows = [
  [["01", "01", "01"], ":C"],
  [["01", "01", "02"], "000:B 0010:A 0011:BC 0100:AC 0101:B 011:A 1:C"],
  [["01", "01", "23"], ":C"],
  [["01", "02", "03"], "00:AB 010:B 0110:BC 0111:A 1000:C 1001:AB 101:A 11:C"],
  [["01", "12", "23"], "000:AB 001:BC 010:AC 011:AB 1:C"],
  [["01", "02", "12"], "00:AB 0100:A 0101:BC 011:A 100:B 1010:AC 1011:B 11:C"],
];
const tours = {
  A: [0, 1, 2, 3],
  B: [0, 1, 3, 2],
  C: [0, 2, 1, 3],
};

const scale = 1_000_000n;
function floorRoot(n) {
  let low = 0n;
  let high = 8n * scale;
  while (high - low > 1n) {
    const midpoint = (high + low) / 2n;
    if (midpoint ** 2n <= n) low = midpoint;
    else high = midpoint;
  }
  return low;
}
const lowerSqrt2 = floorRoot(2n * scale ** 2n);
const terms = Array.from({ length: 49 }, (_, q) => {
  for (let k = 0; 2 * k ** 2 <= q; k++) {
    if (q === 2 * k ** 2) return [BigInt(q * k), 0n];
  }
  const n = BigInt(q) * scale ** 2n;
  const root = floorRoot(n);
  return [0n, BigInt(q) * (root ** 2n === n ? root : root + 1n)];
});

function visitCorners(lo, hi, group) {
  const free = lo.flatMap((v, i) => v === hi[i] ? [] : [i]);
  const points = lo.slice();
  for (let mask = 0; mask < 2 ** free.length; mask++) {
    free.forEach((v, bit) => { points[v] = mask & (1 << bit) ? hi[v] : lo[v]; });
    let remaining = 512n * BigInt(group.length);
    let upper = 0n;
    for (const id of group) {
      const tour = tours[id];
      for (let i = 0; i < 4; i++) {
        const a = 3 * tour[i];
        const b = 3 * tour[(i + 1) % 4];
        const q = (points[a] - points[b]) ** 2 + (points[a + 1] - points[b + 1]) ** 2 +
          (points[a + 2] - points[b + 2]) ** 2;
        remaining -= terms[q][0];
        upper += terms[q][1];
      }
    }
    if (remaining > 0n && upper <= remaining * lowerSqrt2) continue;
    assert(remaining === 0n && upper === 0n);
    assert(points.every((v) => v === 0 || v === 4));
    const codes = Array.from({ length: 4 }, (_, i) =>
      points[3 * i] + points[3 * i + 1] / 2 + points[3 * i + 2] / 4,
    ).sort((a, b) => a - b).join("");
    assert(codes === "0356" || codes === "1247");
  }
}

let count = 0;
for (const [contacts, table] of rows) {
  const leaves = new Map(table.split(" ").map((entry) => entry.split(":")));
  const lo = Array(12).fill(0);
  const hi = Array(12).fill(4);
  contacts.forEach(([a, b], axis) => {
    hi[3 * Number(a) + axis] = 0;
    lo[3 * Number(b) + axis] = 4;
  });
  function verify(path) {
    if (leaves.has(path)) {
      visitCorners(lo, hi, leaves.get(path));
      leaves.delete(path);
      count++;
      return;
    }
    assert([...leaves.keys()].some((key) => key.startsWith(path)));
    const widths = hi.map((upper, i) => upper - lo[i]);
    const width = Math.max(...widths);
    const i = widths.indexOf(width);
    assert(width >= 2);
    const lower = lo[i];
    const upper = hi[i];
    const midpoint = (lower + upper) / 2;
    hi[i] = midpoint;
    verify(path + "0");
    hi[i] = upper;
    lo[i] = midpoint;
    verify(path + "1");
    lo[i] = lower;
  }
  verify("");
  assert.equal(leaves.size, 0);
}
assert.equal(count, 30);
console.log("Verified 30 four-point boxes across six face-contact patterns.");
