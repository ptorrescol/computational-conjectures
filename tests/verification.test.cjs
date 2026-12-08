'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const verifier=require('../investigations/new/gao-2026-conjecture-5-1-2/verify.cjs');
const examples=require('../investigations/new/gao-2026-conjecture-5-1-2/examples.json');
test('every proposed balanced candidate is beaten with exact enclosures',()=>{
  const result=verifier.verifyAll(examples);
  assert.deepEqual(result.cases.map(c=>c.balancedCandidates),[3,12]);
  assert(result.cases.every(c=>c.strictlyGreater));
});
test('rejects a competing cycle substituted for the counterexample',()=>{
  const c=structuredClone(examples.cases[0]);
  c.edges=[[1,2],[2,3],[3,4],[4,1]];
  c.expected_degrees=[2,2,2,2];c.expected_products=[4,4,4,4];
  assert.throws(()=>verifier.verifyCase(c),/strictly exceed/);
});
test('rejects malformed, duplicated, or disconnected hypergraphs',()=>{
  assert.throws(()=>verifier.checkHypergraph([[1,2],[1,2]],2,2,3),/Repeated edge/);
  assert.throws(()=>verifier.checkHypergraph([[1,1]],2,1,2),/Repeated vertex/);
  assert.throws(()=>verifier.checkHypergraph([[1,2],[3,4]],2,2,4),/Disconnected/);
  assert.throws(()=>verifier.checkHypergraph([[1,2,3]],2,1,3),/Non-uniform/);
  assert.throws(()=>verifier.checkHypergraph([[1,9]],2,1,2),/Invalid vertex label/);
});
test('rejects evidence with a wrong stored degree sequence',()=>{
  const c=structuredClone(examples.cases[1]);c.expected_degrees[0]=3;
  assert.throws(()=>verifier.verifyCase(c),/Degree record mismatch/);
});
test('integer square-root brackets include nonsquares beyond float precision',()=>{
  for(const n of [0n,1n,2n,3n,4n,10n**50n-1n,10n**50n+1n]) {
    const s=verifier.sqrtFloor(n);assert(s*s<=n && (s+1n)*(s+1n)>n);
  }
});
