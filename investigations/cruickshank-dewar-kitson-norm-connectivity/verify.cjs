'use strict';

const assert = require('node:assert/strict');

function verifyColoring(a, b, expectedColorZero) {
  const dimension = a.length;
  const points = [a, b].flatMap(sequence => sequence.map((_, vertex) =>
    sequence.map((_, coordinate) => sequence[(vertex - coordinate + dimension) % dimension]),
  ));
  assert.equal(new Set(points.map(point => point.join(','))).size, 2 * dimension);

  const colors = a.map(() => []);
  let minimumMargin = Infinity;
  for (let first = 0; first < points.length; first++) {
    for (let second = first + 1; second < points.length; second++) {
      const differences = points[first].map((value, i) => Math.abs(value - points[second][i]));
      const [largest, runnerUp] = [...differences].sort((x, y) => y - x);
      assert(largest > runnerUp);
      minimumMargin = Math.min(minimumMargin, largest - runnerUp);
      colors[differences.indexOf(largest)].push(`${first},${second}`);
    }
  }

  for (const [shift, actual] of colors.entries()) {
    const expected = expectedColorZero.map(edge => edge.map(vertex => {
      const orbit = Math.floor(vertex / dimension);
      return orbit * dimension + (vertex + shift) % dimension;
    }).sort((x, y) => x - y).join(','));
    assert.deepEqual(new Set(actual), new Set(expected));
  }
  assert.equal(minimumMargin, 1);
}

function verifyOddFamily(dimension) {
  const half = (dimension - 1) / 2;
  const offset = dimension ** 2;
  const a = Array(dimension).fill(0);
  const b = Array(dimension).fill(-offset);
  const edges = [[0, dimension]];
  a[0] = 4 * offset;
  for (let j = 1; j <= half; j++) {
    const weight = j * (dimension - 2 * j);
    a[j] = 4 * offset - dimension * j;
    b[j] = -offset - weight;
    b[dimension - j] = offset + weight;
    edges.push([0, dimension - j], [0, dimension + j], [j, dimension],
      [dimension + j, 2 * dimension - j]);
  }
  verifyColoring(a, b, edges);
}

function branchPivot(size, numerator, denominator) {
  const b = BigInt(size);
  const leaf = denominator - numerator;
  return (b * denominator - numerator) * leaf - (b - 1n) * denominator ** 2n;
}

function negativePivots(branches, numerator, denominator) {
  const pivots = branches.map(size => branchPivot(size, numerator, denominator));
  assert(pivots.every(value => value !== 0n));
  const common = pivots.reduce((product, value) => product * (value < 0n ? -value : value), 1n);
  const reciprocalSum = pivots.reduce((sum, value) => sum + common / value, 0n);
  const center = (BigInt(branches.length) * denominator - numerator) * common
    - denominator ** 2n * (denominator - numerator) * reciprocalSum;
  assert.notEqual(center, 0n);
  return pivots.filter(value => value < 0n).length + Number(center < 0n);
}

for (const dimension of [5, 7, 9, 21]) verifyOddFamily(dimension);
verifyColoring([20, 0, 0, 8, 14], [-18, -20, -16, 7, 6],
  [[0, 1], [0, 2], [0, 5], [0, 6], [0, 7], [3, 7], [4, 7], [5, 9], [6, 8]]);
verifyColoring([100, 89, 78, 0, 65, 0, 0], [-10, -20, -22, -16, 16, 22, 20],
  [[0, 3], [0, 5], [0, 6], [0, 7], [0, 8], [0, 9], [0, 10], [1, 7], [2, 7],
    [4, 8], [8, 13], [9, 12], [10, 11]]);

for (const [dimension, numerator, denominator, expected] of [
  [4, 1n, 3n, 1], [5, 3n, 10n, 2], [7, 1n, 4n, 2],
]) {
  const pivot = branchPivot(dimension, numerator, denominator);
  const offDiagonal = denominator * (denominator - numerator);
  assert(pivot !== offDiagonal && pivot !== -offDiagonal);
  assert.equal([pivot - offDiagonal, pivot + offDiagonal].filter(value => value < 0n).length, expected);
}
for (const branches of [[3, 3, 1], [3, 2, 2], [3, 2, 1, 1]]) {
  assert(negativePivots(branches, 1n, 3n) >= 2);
}
for (const branches of [[4, 2, 2, 1], [4, 2, 1, 1, 1], [3, 2, 2, 2]]) {
  assert(negativePivots(branches, 3n, 10n) >= 2);
}
assert.equal(negativePivots([3, 2, 2, 1, 1], 3n, 10n), 1);
assert.equal(negativePivots([3, 3, 2, 2, 1, 1, 1], 1n, 4n), 1);
function canonicalTree(tree) {
  function rootedCode(vertex, parent) {
    const children = tree[vertex].filter(neighbor => neighbor !== parent);
    return '(' + children.map(child => rootedCode(child, vertex)).sort().join('') + ')';
  }
  return tree.map((_, root) => rootedCode(root, -1)).sort()[0];
}

function negativeTreePivots(tree, numerator, denominator) {
  let count = 0;
  function eliminate(vertex, parent) {
    let top = BigInt(tree[vertex].length) * denominator - numerator;
    let bottom = denominator;
    for (const child of tree[vertex]) {
      if (child === parent) continue;
      const [childTop, childBottom] = eliminate(child, vertex);
      top = top * childTop - bottom * childBottom;
      bottom *= childTop;
    }
    assert.notEqual(top, 0n, 'Zero elimination pivot');
    if ((top < 0n) !== (bottom < 0n)) count++;
    return [top, bottom];
  }
  eliminate(0, -1);
  return count;
}

function treeWithBranches(sizes) {
  const tree = [[]];
  for (const size of sizes) {
    const root = tree.length;
    tree[0].push(root);
    tree.push([0]);
    for (let leaf = 1; leaf < size; leaf++) {
      tree[root].push(tree.length);
      tree.push([root]);
    }
  }
  return tree;
}

function verifyDimensionSix() {
  let trees = [[[]]];
  const counts = [1];
  for (let n = 2; n <= 12; n++) {
    const next = new Map();
    for (const tree of trees) {
      for (let parent = 0; parent < tree.length; parent++) {
        const expanded = tree.map(neighbors => [...neighbors]);
        expanded[parent].push(tree.length);
        expanded.push([parent]);
        const key = canonicalTree(expanded);
        if (!next.has(key)) next.set(key, expanded);
      }
    }
    trees = [...next.values()];
    counts.push(trees.length);
  }
  assert.deepEqual(counts, [1, 1, 1, 2, 3, 6, 11, 23, 47, 106, 235, 551]);
  const eligible = trees.filter(tree => tree.every(neighbors => neighbors.length <= 6));
  assert.equal(eligible.length, 520);
  const above = (top, bottom) =>
    eligible.filter(tree => negativeTreePivots(tree, top, bottom) === 1);
  assert.equal(above(2583n, 10000n).length, 8);

  const candidates = [[2, 2, 2, 2, 2, 1], [3, 2, 2, 2, 1, 1], [3, 2, 2, 2, 2]];
  assert.deepEqual(above(29n, 100n).map(canonicalTree).sort(),
    candidates.map(sizes => canonicalTree(treeWithBranches(sizes))).sort());
  for (const sizes of candidates.slice(0, 2)) {
    assert.equal(sizes.length, 6);
    assert(sizes.filter(size => size === 1).length <= 2);
  }
  assert(6 * 2 < 6 * 5 / 2);
  assert.equal(negativeTreePivots(treeWithBranches(candidates[2]), 292n, 1000n), 2);
}

verifyDimensionSix();
console.log('Fixed colorings, rational spectral comparisons and the dimension-six tree screen passed.');
