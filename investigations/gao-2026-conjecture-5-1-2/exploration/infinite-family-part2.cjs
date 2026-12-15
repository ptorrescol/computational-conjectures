const fs=require('fs'),assert=require('assert/strict');
// Parameter n >= 7; compare K_n with one new pendant vertex to all
// conjecturally permitted almost-regular graphs at m=C(n,2)+1 edges.
// The proof is symbolic in infinite-family-part2.html; these are diagnostics.
const samples=[];
for(let n=7;n<=100;n++){
 const N=BigInt(n),m=N*(N-1n)/2n+1n;
 const predictedM1=4n*(N-1n)**2n+(N-3n)*(N-2n)**2n;
 const upperTwice=predictedM1+N+1n;
 const coreRRLowerTwice=N*(N-1n)**2n;
 const gap=coreRRLowerTwice-upperTwice;
 assert.equal(gap,(N-1n)*(N-7n));
 assert(gap>=0n);
 const actual=(n-1)*(Math.sqrt(n*(n-1))+1/Math.sqrt(n*(n-1)))+(n-1)*(n-2)/2*((n-1)+1/(n-1))+Math.sqrt(n)+1/Math.sqrt(n);
 samples.push({n,m:String(m),predictedUpper:Number(upperTwice)/2,actual,twiceCertifiedCoreGap:String(gap)});
}
fs.writeFileSync(__dirname+'/infinite-family-part2-results.json',JSON.stringify({scope:'Exact algebra diagnostics for n=7..100; infinite proof is analytical, not inferred from these samples.',samples},null,2));
console.log(JSON.stringify({first:samples[0],last:samples.at(-1),samples:samples.length}));
