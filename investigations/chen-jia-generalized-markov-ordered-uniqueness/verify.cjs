const assert = require("node:assert/strict");

function checkEquation([a, b, c], [p, q, r]) {
  const left = a * a + b * b + c * c + p * b * c + q * c * a + r * a * b;
  const right = (3n + p + q + r) * a * b * c;
  assert.equal(left, right);
}

function flip(triple, lambda, coordinate) {
  const x = triple[(coordinate + 1) % 3];
  const y = triple[(coordinate + 2) % 3];
  const numerator = x * x + y * y + lambda[coordinate] * x * y;
  assert.equal(numerator % triple[coordinate], 0n);
  const next = [...triple];
  next[coordinate] = numerator / triple[coordinate];
  return next;
}

const expected = [
  ["2,0,4", 1849, "1849,37,6", "1849,386,1"],
  ["2,3,0", 2209, "2209,281,1", "2209,139,2"],
  ["2,1,5", 4096, "4096,57,7", "4096,703,1"],
  ["9,8,2", 4181, "4181,210,1", "4181,49,4"],
];
const cap = 4181n;
const limit = 12n;
const collisions = [];
let visited = 0;
let ordered = 0;

for (let p = 0n; p <= limit; p++) {
  for (let q = 0n; q <= limit; q++) {
    for (let r = 0n; r <= limit; r++) {
      const lambda = [p, q, r];
      const byMaximum = new Map();
      const queue = [{ triple: [1n, 1n, 1n], previous: -1 }];
      for (const { triple, previous } of queue) {
        visited++;
        const [a, b, c] = triple;
        if (a >= b && b >= c) {
          ordered++;
          const match = byMaximum.get(a);
          if (match) {
            checkEquation(match, lambda);
            checkEquation(triple, lambda);
            collisions.push([lambda.join(","), Number(a), match.join(","), triple.join(",")]);
          } else {
            byMaximum.set(a, triple);
          }
        }
        for (let i = 0; i < 3; i++) {
          if (i === previous) continue;
          const next = flip(triple, lambda, i);
          assert(triple.every((value) => next[i] > value));
          if (next[i] <= cap) queue.push({ triple: next, previous: i });
        }
      }
    }
  }
}

assert.equal(visited, 40684);
assert.equal(ordered, 9710);
assert.deepEqual(collisions.sort((a, b) => a[1] - b[1]), expected);

for (const l of [0n, 1n, 12n, 100n]) {
  const lambda = [2n, l, l + 4n];
  const t = l + 6n;
  const a = 2n * l + 9n;
  const root = 2n * l * l + 19n * l + 43n;
  const formulas = [[root * root, a * root - 1n, 1n], [root * root, root - t, t]];
  for (const [word, index] of [["12121", 0], ["321", 1]]) {
    const triple = [...word].reduce((point, digit) => flip(point, lambda, Number(digit) - 1), [1n, 1n, 1n]);
    assert.deepEqual(triple, formulas[index]);
    assert(triple[0] > triple[1] && triple[1] > triple[2]);
    checkEquation(triple, lambda);
  }
}
console.log("Verified four ordered collisions in 40,684 bounded triples and four fixed family instances.");
