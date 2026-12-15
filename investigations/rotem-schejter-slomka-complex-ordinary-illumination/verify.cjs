const assert = require("node:assert/strict");

const alpha = [0, 288, 216];
const gamma = [0, 24, 48];
const norm = (angle, period) => ((angle % period) + period) % period;

let worst = 0;
for (let j = 0; j < 3; j++) {
  const incoming = (j + 2) % 3;
  const rectangles = [];
  for (let i = 0; i < 5; i++) {
    rectangles.push([alpha[j] + 144 * i, gamma[j] + 72 * i]);
    rectangles.push([alpha[incoming] + 144 * i + 180, gamma[incoming] + 72 * i]);
  }

  const endpoints = new Set([0, 720]);
  for (const [, y] of rectangles) {
    endpoints.add(norm(2 * y - 180, 720));
    endpoints.add(norm(2 * y + 180, 720));
  }
  const cuts = [...endpoints].sort((a, b) => a - b);
  const midpoints = cuts.slice(1).map((right, i) => (right + cuts[i]) / 2);
  for (const phase of [...cuts.slice(0, -1), ...midpoints]) {
    const centers = rectangles.filter(([, y]) => Math.abs(norm(phase - 2 * y + 360, 720) - 360) < 180)
      .map(([x]) => norm(x, 360)).sort((a, b) => a - b);
    assert(centers.length > 0);
    for (let i = 0; i < centers.length; i++) {
      const after = centers[i + 1] ?? centers[0] + 360;
      worst = Math.max(worst, after - centers[i]);
    }
  }
}

assert.equal(worst, 108);
console.log("Verified all three tori at every vertical endpoint and interval. Largest gap: 108 degrees.");
