const assert = require("node:assert/strict");

const order = 14;
const all = (1 << order) - 1;
const closed = Array.from({ length: order }, (_, vertex) => 1 << vertex);
for (let line = 0; line < 7; line++) {
  for (const offset of [0, 1, 3]) {
    const point = (line + offset) % 7;
    closed[point] |= 1 << (7 + line);
    closed[7 + line] |= 1 << point;
  }
}

const vertices = Array.from({ length: order }, (_, vertex) => vertex);
const members = (set) => vertices.filter((vertex) => (set & (1 << vertex)) !== 0);
const moves = closed.map(members);

let transitions = 0;
let maximumClean = 0;
for (const a of vertices) {
  for (const b of vertices) {
    const oldGas = all & ~(closed[a] | closed[b]);
    for (const u of moves[a]) {
      for (const v of moves[b]) {
        const protectedSet = closed[u] | closed[v];
        const beforeSpread = oldGas & ~protectedSet;
        const expandedGas = members(beforeSpread).reduce((gas, x) => gas | closed[x], 0);
        const afterSpread = expandedGas & ~protectedSet;

        assert.equal(afterSpread, all & ~protectedSet);
        maximumClean = Math.max(maximumClean, order - members(beforeSpread).length);
        transitions++;
      }
    }
  }
}

assert.equal(transitions, 3136);
assert.equal(maximumClean, 10);
console.log("Verified 196 closed Heawood states and 3,136 transitions. Maximum clean: 10.");
