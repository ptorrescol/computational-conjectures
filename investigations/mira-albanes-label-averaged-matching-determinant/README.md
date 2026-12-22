# Real roots of a matching determinant averaged over labellings

Number the vertices of a graph and orient each edge from the smaller label to the larger one. If $X$ is the resulting skew-adjacency matrix, $\det(xI+iX)$ has only real roots. Mira-Albanés conjectured that the average of these polynomials over all labellings, written $\bar A(G;x,-1)$, also has only real roots. I prove this for every graph. A [Lean proof](https://github.com/the-omega-institute/trureturing/pull/46298) by another project was posted one day before mine, which I learned only after publishing.

The idea is to replace the labelling by independent uniform numbers at the vertices. When one vertex varies and the others stay fixed, all the polynomials are interlaced by the same one, the polynomial with that vertex deleted. Averaging one vertex at a time then keeps the roots real. The argument works for any Hermitian matrix whose entries depend on independent variables attached to the vertices.

The note also compares largest roots. The largest root of $\bar A(G;x,-1)$ is at least that of the matching polynomial and at most the largest adjacency eigenvalue. For connected graphs it equals the first exactly when the graph has no even cycle. Some labelling has all its eigenvalues at or below the largest root of the average.

For a graph of maximum degree $\Delta\ge2$, that largest root is less than $\frac2\pi(\sqrt{\Delta-1}+1)^2$. So every such graph has an acyclic orientation whose skew-adjacency eigenvalues are at most about $\frac2\pi\Delta$ in absolute value. Complete graphs show that the constant $\frac2\pi$ is best possible.

[Proof note](note/averaged-matching-determinant.pdf) · [LaTeX source](note/averaged-matching-determinant.tex) · [Original statement](source.md) · [Related work](literature.md) · [Verification](verification.md)

Run `node verify.cjs` for the exact small-graph checks. Independent review and priority confirmation are pending.
