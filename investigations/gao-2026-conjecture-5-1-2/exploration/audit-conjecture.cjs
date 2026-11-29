const fs=require('fs'),assert=require('assert/strict');
function sqrtFloor(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let b=(a+n/a)/2n;if(b>=a)return a;a=b;}}
const S=10n**15n;
function edges(n,k){let out=[];function f(a,start){if(a.length===k){out.push(a);return;}for(let i=start;i<n;i++)f([...a,i],i+1);}f([],0);return out;}
function connected(E,n){let seen=new Set([0]);for(let pass=0;pass<n;pass++)for(let e of E)if(e.some(v=>seen.has(v)))for(let v of e)seen.add(v);return seen.size===n;}
function value(E,n){let d=Array(n).fill(0);for(let e of E)for(let v of e)d[v]++;let products=E.map(e=>e.reduce((p,v)=>p*d[v],1)).sort((a,b)=>a-b);let lower=0n,upper=0n;for(let p0 of products){let p=BigInt(p0),r=sqrtFloor(p*S*S);assert(r*r<=p*S*S&&(r+1n)**2n>p*S*S);lower+=r*(p+1n)/p;upper+=(r+1n)*(p+1n)/p+1n;}return {degrees:d,products,lower,upper};}
function enumerate(n,k,m,visit){const A=edges(n,k);function f(es,start){if(es.length===m){if(connected(es,n))visit(es,value(es,n));return;}for(let i=start;i<=A.length-(m-es.length);i++)f([...es,A[i]],i+1);}f([],0);}
const W2=[[0,1],[0,2],[0,3],[1,2]],W3=[[0,1,2],[0,1,3],[0,1,4],[0,2,3],[1,2,3]],a=value(W2,4),b=value(W3,5);
let graphCounts={},nonmaxUpper=0n,maximizerCopies=0;
for(let n=2;n<=5;n++){let count=0;enumerate(n,2,4,(E,v)=>{count++;if(v.products.join(',')===a.products.join(','))maximizerCopies++;else{assert(v.upper<a.lower);if(v.upper>nonmaxUpper)nonmaxUpper=v.upper;}});graphCounts[n]=count;}
let balancedCount=0,otherCount=0,balancedUpper=0n;
enumerate(5,3,5,(E,v)=>{if(Math.max(...v.degrees)-Math.min(...v.degrees)<=1){balancedCount++;assert(v.degrees.every(x=>x===3));assert(v.products.every(x=>x===27));assert(v.upper<b.lower);if(v.upper>balancedUpper)balancedUpper=v.upper;}else otherCount++;});
assert(597n**2n>3n*266n**2n);
assert(12n**2n<6n*5n**2n);assert(17n**2n<3n*10n**2n);
// Audit the alternative reading in which disconnected competitors are allowed.
let unrestrictedCounts={};
for(let n=2;n<=8;n++){
  const A=edges(n,2);let count=0;
  function select(es,start){
    if(es.length===4){const v=value(es,n);if(v.degrees.some(x=>x===0))return;count++;if(v.products.join(',')!==a.products.join(','))assert(v.upper<a.lower);return;}
    for(let i=start;i<=A.length-(4-es.length);i++)select([...es,A[i]],i+1);
  }
  select([],0);unrestrictedCounts[n]=count;
}
// For the 3-uniform witness, its exact rational lower bound is >30.
assert(b.lower>30n*S);
// Disconnected 5-edge simple 3-uniform hypergraphs:
// If all components have <=3 edges, every edge product <=27, and
// sqrt(27)+1/sqrt(27)<6 (square the positive inequality 28<6*sqrt(27)).
assert(28n**2n<36n*27n);
// Otherwise the edge partition is 4+1. In a simple 4-edge component,
// each edge product <=36: with two universal vertices the third degree
// is 1; with one universal vertex the other degrees are <=3; with none,
// all are <=3. Three universal vertices would force repeated edges.
// Hence its score plus the isolated edge is <=4*(6+1/6)+2=80/3<30.
assert(80n<90n);
const out={checked:'2026-11-29',scale:S,graph:{witness:a,graphCounts,maximizerCopies,nonmaxUpper,globalMaximality:'Connected simple graph with 4 edges has at most 5 vertices; all cases enumerated.'},threeUniform:{witness:b,balancedCount,otherCount,balancedUpper,globalMaximality:'Not claimed or needed: witness beats every structure permitted by the conjecture.'},rationalProofs:true};
out.unrestrictedGraphCounts=unrestrictedCounts;
out.disconnectedThreeUniformBound='Every disconnected simple 3-uniform hypergraph with 5 edges has F<30, whereas witness F>30; proof in script comments and audit report.';
fs.writeFileSync(__dirname+'/interpretation-verification.json',JSON.stringify(out,(_,v)=>typeof v==='bigint'?v.toString():v,2));
console.log(JSON.stringify(out,(_,v)=>typeof v==='bigint'?v.toString():v));
