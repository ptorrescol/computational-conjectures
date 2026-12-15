const assert = require("node:assert/strict");

function add(left, right) {
  return Array.from({ length: Math.max(left.length, right.length) },
    (_, index) => (left[index] ?? 0n) + (right[index] ?? 0n));
}

function scale(poly, factor) {
  return poly.map(coefficient => factor * coefficient);
}

function multiply(left, right) {
  const product = Array(left.length + right.length - 1).fill(0n);
  left.forEach((value, i) => right.forEach((other, j) => {
    product[i + j] += value * other;
  }));
  return product;
}

function power(poly, exponent) {
  let result = [1n];
  for (let i = 0; i < exponent; i += 1) result = multiply(result, poly);
  return result;
}

function substitute(poly, argument) {
  return poly.reduceRight(
    (result, coefficient) => add(multiply(result, argument), [coefficient]),
    [0n],
  );
}

let B = [0n, 1n];
let scaleFactor = 1n;
let bestNumerator = 1n;
let bestDenominator = 2n;
for (let r = 1; r <= 32; r += 1) {
  const R = BigInt(r);
  const v = [1n, 1n];
  const shifted = add(v, [R]);
  const vPlusOne = add(v, [1n]);
  const shiftedPlusOne = add(shifted, [1n]);
  const firstTerm = multiply(multiply(shifted, substitute(B, shifted)), power(vPlusOne, r));
  const secondTerm = multiply(multiply(v, substitute(B, v)), power(shiftedPlusOne, r));
  const squaredNorm = add(add(power(shifted, 2), power(v, 2)), [R]);
  const numerator = multiply(squaredNorm, power(add(firstTerm, scale(secondTerm, -1n)), 2));
  const denominator = scale(
    multiply(power(add(shifted, v), 2), multiply(power(vPlusOne, 2 * r), power(shiftedPlusOne, 2 * r))),
    (scaleFactor * R) ** 2n,
  );

  if (r < 4) {
    const difference = add(denominator, scale(numerator, -2n));
    assert(difference.every(value => value >= 0n));
    assert(difference[0] > 0n);
  } else {
    const difference = add(scale(denominator, numerator[0]), scale(numerator, -denominator[0]));
    assert(2n * numerator[0] > denominator[0]);
    assert(difference.every(value => value >= 0n));
    assert.equal(difference[0], 0n);
    assert(difference[2] > 0n);
    assert(numerator[0] * bestDenominator > denominator[0] * bestNumerator);
    bestNumerator = numerator[0];
    bestDenominator = denominator[0];
  }
  console.log(`Exact maximum comparison passed for support size ${r + 2}`);

  const derivative = B.slice(1).map((coefficient, index) => coefficient * BigInt(index + 1));
  B = add(multiply([2n * R, 3n * R], B), scale(multiply([0n, 1n, 1n], derivative), -1n));
  scaleFactor *= 2n * R;
}
