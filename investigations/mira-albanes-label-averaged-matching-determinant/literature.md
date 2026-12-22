# Related work

Searched on 22 December 2026, by web search and in the reference list of the source. Queries covered the averaged skew-adjacency polynomial, expected characteristic polynomials with vertex variables, common interlacing by principal minors, and the cycle weights from tanh. That search missed a proof of Conjecture 6.6, listed first below. I found no statement of the vertex-variable theorem, the largest-root comparison or the maximum-degree bound.

- [The trureturing project](https://github.com/the-omega-institute/trureturing/pull/46298) posted a Lean proof of Conjecture 6.6 on 21 December 2026, one day before this investigation was published. It averages over finitely many label blocks and passes to a limit. The pull request was still open when I read its description. I have not run the Lean code. The conjecture is therefore not claimed as first solved here.
- [Marcus, Spielman and Srivastava, Interlacing families I](https://arxiv.org/abs/1304.4132) introduced the method of averaging characteristic polynomials with a common interlacing. Their random signs sit on independent edges.
- [Hall, Puder and Sawin, Ramanujan coverings of graphs](https://arxiv.org/abs/1506.02335), Theorem 4.2, proves real-rootedness for sums of Hermitian matrices conjugated by independent rank-one random unitaries. Their graph labellings are independent over edges. An ordering of the vertices makes edge directions dependent, so that result does not directly give the conjecture.
- Godsil and Gutman showed that independent random edge signs average to the matching polynomial. The source recalls the analogue for orientations.
- Heilmann and Lieb proved that the matching polynomial has real roots, of size at most $2\sqrt{\Delta-1}$. The degree bound here follows the same recursion with the even cycles included.

The averaging theorem uses standard tools (Cauchy interlacing and half-plane arguments), so an equivalent statement may exist in the real-stability literature under other terms. Priority is therefore open.
