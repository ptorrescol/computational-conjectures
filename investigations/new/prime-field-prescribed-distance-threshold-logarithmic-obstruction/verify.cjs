const assert = require("node:assert/strict");

for (const { p, side, d, omitted } of [
  { p: 65537, side: 256, d: -1, omitted: 41241 },
  { p: 127, side: 12, d: 2, omitted: 5 },
]) {
  for (let x = 0; x <= side; x++) {
    for (let y = 0; y <= side; y++) {
      const value = x * x - d * y * y;
      assert.notEqual(((value % p) + p) % p, omitted);
    }
  }
  console.log(`Verified omitted residue ${omitted} on the ${side + 1} by ${side + 1} grid modulo ${p}.`);
}
