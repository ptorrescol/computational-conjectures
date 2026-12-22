# Related work

Searched on 22 December 2026.

The conjecture was refuted before this investigation:

- [D. Bhattacharjee's repository](https://github.com/creelie/eConjectureGPParity) proves that the conjecture contradicts itself for every $n\equiv3\pmod 4$, and gives $GP(7,3)$ and $GP(9,2)$ with hand proofs. It credits J. Erlbacher's Demonstrandum project with finding both failures first, in June 2026.
- [A Lean formalization](https://github.com/the-omega-institute/trureturing/issues/8619) of the refutation was reported in September 2026.
- [The symmetric functions catalog](https://www.symmetricfunctions.com/realRootedOpenProblems.htm) lists $GP(9,2)$, $GP(10,2)$, $GP(11,2)$ and $GP(11,4)$ as failures.

These sources treat individual graphs or the isomorphism. I read the first repository's summary, the catalog entry and the issue text, and searched the manuscript source for statements about large $n$. I did not find a result covering $GP(n,2)$ for all large $n$, or a study of the limiting roots of these polynomials. Priority of that statement remains open.

The tool is the Beraha–Kahane–Weiss theorem in the form given by [Sokal, Theorem 1.5](https://arxiv.org/abs/cond-mat/0012369). The root inclusion discs used in the certificate are due to B. T. Smith, *Error bounds for zeros of a polynomial based upon Gerschgorin's theorems*, J. ACM 17 (1970), 661–674.
