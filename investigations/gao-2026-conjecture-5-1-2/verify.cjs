'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const SCALE = 10n ** 18n;

function sqrtFloor(n) {
  assert(n >= 0n);
  if (n < 2n) return n;
  let x = 1n << BigInt(Math.ceil(n.toString(2).length / 2));
  for (;;) {
    const y = (x + n / x) / 2n;
    if (y >= x) return x;
    x = y;
  }
}

function connected(edges, vertexCount) {
  const seen = new Set([1]);
  for (let pass = 0; pass < vertexCount; pass++) {
    for (const e of edges) if (e.some(v => seen.has(v))) e.forEach(v => seen.add(v));
  }
  return seen.size === vertexCount;
}

function checkHypergraph(edges, k, m, vertexCount) {
  assert(Number.isInteger(k) && k >= 2, 'Invalid uniformity');
  assert(Number.isInteger(vertexCount) && vertexCount >= k, 'Invalid vertex count');
  assert.equal(edges.length, m, 'Wrong number of edges');
  const degrees = Array(vertexCount).fill(0);
  const keys = new Set();
  for (const e of edges) {
    assert.equal(e.length, k, 'Non-uniform edge');
    assert.equal(new Set(e).size, k, 'Repeated vertex within edge');
    const key = [...e].sort((a,b) => a-b).join(',');
    assert(!keys.has(key), 'Repeated edge');
    keys.add(key);
    for (const v of e) {
      assert(Number.isInteger(v) && v >= 1 && v <= vertexCount, 'Invalid vertex label');
      degrees[v-1]++;
    }
  }
  assert(connected(edges, vertexCount), 'Disconnected or isolated vertex');
  const products = edges.map(e => e.reduce((p,v) => p * degrees[v-1], 1));
  let lower = 0n, upper = 0n;
  for (const product of products) {
    assert(Number.isSafeInteger(product) && product > 0);
    const p = BigInt(product), target = p * SCALE * SCALE;
    const r = sqrtFloor(target);
    assert(r*r <= target && (r+1n)*(r+1n) > target);
    // sqrt(p)+1/sqrt(p) = (p+1)*sqrt(p)/p.
    // Each endpoint is rounded outward, so decimals are unnecessary.
    lower += (p+1n)*r/p;
    upper += (p+1n)*(r+1n)/p + 1n;
  }
  return { degrees, products, lower, upper };
}

function combinations(items, count, visit, chosen = [], start = 0) {
  if (chosen.length === count) return visit([...chosen]);
  for (let i = start; i <= items.length - (count-chosen.length); i++) {
    chosen.push(items[i]);
    combinations(items, count, visit, chosen, i+1);
    chosen.pop();
  }
}

function choose(n,k) {
  let result = 1;
  for (let j=1;j<=k;j++) result = result*(n-j+1)/j;
  return Math.round(result);
}

function verifyCase(c) {
  assert(choose(c.vertex_count-1,c.k) < c.m && c.m < choose(c.vertex_count,c.k));
  const witness = checkHypergraph(c.edges,c.k,c.m,c.vertex_count);
  assert.deepEqual(witness.degrees,c.expected_degrees,'Degree record mismatch');
  assert.deepEqual(witness.products,c.expected_products,'Edge-product record mismatch');
  const possibleEdges = [];
  combinations(Array.from({length:c.vertex_count},(_,i)=>i+1),c.k,e=>possibleEdges.push(e));
  let balancedCandidates = 0;
  combinations(possibleEdges,c.m,edges => {
    const degrees = Array(c.vertex_count).fill(0);
    for (const e of edges) for (const v of e) degrees[v-1]++;
    if (Math.max(...degrees)-Math.min(...degrees)>1 || !connected(edges,c.vertex_count)) return;
    assert(degrees.every(d=>d===c.conjectured_regular_degree));
    const candidate=checkHypergraph(edges,c.k,c.m,c.vertex_count);
    assert(witness.lower>candidate.upper,'Witness does not strictly exceed proposed candidate');
    balancedCandidates++;
  });
  assert(balancedCandidates>0,'Predicted class unexpectedly empty');
  return {id:c.id,balancedCandidates,degrees:witness.degrees,products:witness.products,
    lowerScaled:String(witness.lower),upperScaled:String(witness.upper),strictlyGreater:true};
}

// Polynomials use exact BigInt coefficients in increasing powers of n.
function add(a,b) {return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));}
function mul(a,b) {const c=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return c;}
function scaled(a,k) {return a.map(x=>x*k);}
function verifyFamily() {
  const n=[0n,1n],n1=[-1n,1n],n2=[-2n,1n],n3=[-3n,1n];
  const upperTwice=add(add(scaled(mul(n1,n1),4n),mul(n3,mul(n2,n2))),[1n,1n]);
  const lowerTwice=mul(n,mul(n1,n1));
  const difference=add(lowerTwice,scaled(upperTwice,-1n));
  const factorization=mul(n1,[-7n,1n]);
  while(difference.at(-1)===0n) difference.pop();
  assert.deepEqual(upperTwice,[-7n,9n,-3n,1n]);
  assert.deepEqual(difference,factorization);
  for(let i=7n;i<=100n;i++) {
    assert((i-1n)*(i-7n)>=0n);
    assert(choose(Number(i),2)<Number(i*(i-1n)/2n+1n));
    assert(i*(i-1n)/2n+1n<i*(i+1n)/2n);
  }
  // Exact rational inequalities used in the two finite proofs.
  assert(6n*25n>144n); assert(3n*100n>289n);
  assert.equal(7n*12n*2n+4n*17n+75n,311n);
  assert(311n>300n); assert(3n<4n); assert(597n-266n*2n>0n);
  return {polynomialIdentity:'2(L_n-U_n)=(n-1)(n-7)',identityCheckedExactly:true,
    sampleParameters:'n=7..100',infiniteProof:'Analytical proof in note/main.tex; samples alone are not an infinite proof.'};
}

function verifyAll(data) {
  assert.equal(data.cases.length,2);
  return {scale:String(SCALE),cases:data.cases.map(verifyCase),family:verifyFamily()};
}
module.exports={sqrtFloor,checkHypergraph,verifyCase,verifyFamily,verifyAll};
if(require.main===module) {
  const data=JSON.parse(fs.readFileSync(path.join(__dirname,'examples.json'),'utf8'));
  console.log(JSON.stringify(verifyAll(data),null,2));
}
