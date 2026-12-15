# A shared budget for the three coordinate flows

The [next bounds](normal-sections-and-thin-sets.md) use the inward reach of the convex hull to handle more boundary contacts and give direct tour constructions in triangles and near segments.

5 December 2026. Write \(F\) for the minimum cubed tour cost. The argument applies at a configuration where a convex combination of shortest tours has zero gradient in every coordinate strictly between 0 and 1. This includes a maximizing counterexample as in the [geometric reduction](geometric-reduction.md).

## The boundary budget

For each unordered edge \(ab\), let \(w_{ab}\) be its mean multiplicity in the weighted shortest tours, and put \(c_{ab}=w_{ab}\|a-b\|\). Define

\[
I_a=\sum_b c_{ab}(a-b),\qquad A=\{a:I_a\ne0\}.
\]

Thus \(3I_a\) is the mean gradient at \(a\). The set \(A\) consists of the boundary points that supply or receive flow. If \(I_{a,j}\ne0\), then \(a_j\) is 0 or 1. Its sign is nonpositive when \(a_j=0\) and nonnegative when \(a_j=1\). The edge support is connected, since it contains a positively weighted Hamiltonian cycle.

Every point lies in \(\operatorname{conv}(A)\). To prove this, choose a linear functional and take its largest value on the configuration. If all points attaining this largest value were outside \(A\), each would be a weighted average of its neighbors, so every neighbor would also attain that value. By connectivity every point would attain it, including \(A\). Thus each linear functional attains its maximum on \(A\). The set \(A\) is nonempty for distinct points, since if it were empty this same averaging argument would force all three coordinates to be constant.

Let \(C(a)\) be the coordinates where \(a_j=0\) or \(1\), and let \(S\) be any subset of the three coordinate axes. The flow identity gives

\[
\sum_{j\in S}J_j
=\sum_a\sum_{j\in S}(a_j-1/2)I_{a,j}
=\frac12\sum_{a\in A}\sum_{j\in S\cap C(a)}|I_{a,j}|.
\]

For the first equality, pair the signed contributions from the two ends of each edge to obtain \(c_{ab}(a_j-b_j)^2\); the second equality uses the boundary signs. Since all incident terms have the same sign at a boundary coordinate, one obtains the joint estimate

\[
\sum_{j\in S}J_j
\le
\sum_{a\in A}
\left(\max_{b\in A}\|a-b\|\right)
\left(\max_{b\in A}\sum_{j\in S\cap C(a)}|a_j-b_j|\right).
\]

Indeed, both factors bound the corresponding quantities at any neighbor, by convexity and the convex hull property. The factor \(1/2\) is cancelled by \(\sum_b w_{ab}=2\).

Let \(D\) be the \(\ell_1\)-diameter of \(A\). Since \(\|a-b\|^2\le\|a-b\|_1\) in the unit cube, setting \(S\) equal to all three axes gives

\[
F\le\sqrt D\sum_{a\in A}\min(D,|C(a)|)\le |A|D^{3/2}.
\]

In particular, at most four flow-supplying boundary points at pairwise \(\ell_1\)-distance at most 2 imply \(F\le8\sqrt2\). This allows arbitrarily many other points, with no restriction on their individual distance to any corner. It applies, for example, if the only points supplying boundary flow are the four alternating corners, and gives \(J_y+J_z\le 8\sqrt2-J_x\) and its coordinate permutations. More generally, if \(D\le2\), the same conclusion holds whenever \(\sum_{a\in A}\min(2,|C(a)|)\le8\), including some configurations with more than four points in \(A\).

In the case \(|A|\le4\) and \(D\le2\), equality forces the alternating-corner tetrahedron. Equality would require exactly four points in \(A\), and every edge of positive weight incident to \(a\in A\) would need \(\|a-b\|=\sqrt2\) and \(\|a-b\|_1=2\). The endpoints then differ by 1 in two coordinates and agree in the third. The common sign of the edge contributions at the two boundary coordinates of \(b\) ensures \(b\in A\). Connectivity gives \(X=A\). A noncorner point can have at most one neighbor differing by 1 in two coordinates and agreeing in the third, since both changed coordinates would have to be fixed boundary coordinates. Each point has two distinct neighbors in a tour on the four points. Thus all four are corners, and every supported edge preserves cube parity.

## What a nearly saturated flow leaves for interior edges

For a face with perpendicular coordinate \(x=0\), let \(E_0\) be the edges with exactly one endpoint on the face. The same flow balance gives

\[
\sum_{ab\notin E_0} c_{ab}(a_x-b_x)^2
=\sum_{\substack{ab\in E_0\\a_x=0}} c_{ab}b_x(1-b_x).
\]

This follows by subtracting the \(x\)-energy of the face edges from the boundary expression \(J_x=\sum_{ab\in E_0,\,a_x=0}c_{ab}b_x\). If the face has two points and \(J_x\) approaches \(4\sqrt2\), the [two-edge exchange bound](opposite-face-flow.md#exactly-two-points-on-a-face) makes the right side tend to zero uniformly in the size of the point set. For individual tours, each summand is bounded by \(\sqrt3\) and there are at most four face edges. In tours whose face flow is near \(4\sqrt2\), all four other endpoints approach \(x=1\), by the equality conditions and compactness of the at most six endpoints. The total weight of tours whose face flow falls below \(4\sqrt2-\delta\) is at most \((4\sqrt2-J_x)/\delta\). Applying these two bounds to the average proves the claim. This controls the remaining energy in the \(x\)-direction. Additional sources on the other faces can still contribute transverse flow, and the general combined bound remains open.

The status search still identifies \(8\sqrt2\) as the exact conjectured universal upper bound. The alternating tetrahedron supplies the proved lower bound; the asymptotic result is for dimension tending to infinity. The November problem list asks the sharp three-dimensional question explicitly. [Balogh–Clemen–Dumitrescu, Conjecture 5.5](https://arxiv.org/html/2310.02839#S5) · [Gordeev, Theorem 1.7](https://arxiv.org/html/2603.22010#S1) · [Question 4.1](https://arxiv.org/html/2611.03403#S4)
