'use strict';

const assert = require('node:assert/strict');

function identity(n) {
  return Array.from({ length: n }, (_, i) => i + 1);
}

function stackSort(permutation) {
  const stack = [];
  const output = [];
  for (const value of permutation) {
    while (stack.length && stack.at(-1) < value) output.push(stack.pop());
    stack.push(value);
  }
  return output.concat(stack.reverse());
}

function orbit(permutation) {
  const vertices = [permutation];
  while (vertices.at(-1).some((value, i) => value !== i + 1)) {
    assert(vertices.length < permutation.length, 'Stack-sort orbit did not terminate');
    vertices.push(stackSort(vertices.at(-1)));
  }
  return vertices;
}

function dot(a, b) {
  return a.reduce((sum, value, i) => sum + value * b[i], 0n);
}

function edgeVectors(vertices) {
  const base = vertices.at(-1);
  return vertices.slice(0, -1).map(vertex => vertex.map((value, i) => BigInt(value - base[i])));
}

function verifySegment(permutation, expectedSquaredLength) {
  const vertices = orbit(permutation);
  assert.equal(vertices.length, 2);
  const [edge] = edgeVectors(vertices);
  assert.equal(dot(edge, edge), expectedSquaredLength);
}

function verifyRepeatedBlocks(blockLength, copies, padding) {
  const root = identity(blockLength);
  const block = root.slice(1).concat(1);
  const permutation = Array.from({ length: copies }, (_, j) =>
    block.map(value => value + j * blockLength)).flat();
  permutation.push(...identity(padding).map(value => value + copies * blockLength));

  const vertices = orbit(permutation);
  const edges = edgeVectors(vertices).reverse();
  assert.equal(edges.length, blockLength - 1);

  let determinant = 1n;
  let factorial = 1n;
  for (const [i, edge] of edges.entries()) {
    const k = BigInt(i + 1);
    const diagonal = dot(edge, edge);
    assert.equal(diagonal, BigInt(copies) * k * (k + 1n));
    for (const earlier of edges.slice(0, i)) assert.equal(dot(edge, earlier), 0n);
    determinant *= diagonal;
    factorial *= k;
  }
  assert.equal(determinant, factorial ** 2n * BigInt(blockLength) *
    BigInt(copies) ** BigInt(blockLength - 1));
  return determinant / factorial ** 2n;
}

verifySegment([1, 2, 5, 4, 3], 8n);
for (let n = 2; n <= 40; n++) {
  const length = BigInt(n);
  verifySegment(identity(n).reverse(), length * (length ** 2n - 1n) / 3n);
}
assert.equal(verifyRepeatedBlocks(3, 2, 0), 12n);

let cases = 0;
for (let r = 2; r <= 12; r++) {
  for (let m = 1; m <= 5; m++) {
    for (let t = 0; t <= 2; t++) {
      verifyRepeatedBlocks(r, m, t);
      cases++;
    }
  }
}
console.log('Verified the source example and the reversed permutations through length 40.');
console.log('Verified ' + cases + ' repeated-block volumes by exact orbit and Gram computations.');
