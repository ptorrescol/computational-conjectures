# A corner-neighborhood bound independent of the number of points

5 December 2026. A tour costs the sum of the cubes of its Euclidean edge lengths. A two-point tour counts the edge twice.

**Theorem.** Let \(X\) be a finite nonempty subset of the unit cube. If each point is within \(1/16\) in the maximum norm of some cube vertex, then \(X\) admits a tour of cost at most \(8\sqrt2\). If the occupied neighborhoods are the four alternating vertices \(000,011,101,110\) or their complements, the same statement holds with radius \(1/9\), provided all four neighborhoods are occupied. In both statements the upper bound is attained only by the two alternating-corner tetrahedra.

The earlier [cluster argument](small-case-comparison.md) gave a radius of \(1/(5\sqrt n)\). Here the radius is independent of \(n\). The proof pays for arbitrarily many points in a cluster by scaling an existing tour bound, then selects the cluster endpoints to capture the savings on the long edges.

## Paths inside the clusters

Gordeev's Theorem 1.9(2) gives a universal upper bound of \(24e\sqrt3<120\) on the cubed cost of a tour in the three-dimensional unit cube. After scaling, a cube of side length \(\rho\) has a bound of \(120\rho^3\). A tour of at least two points can be cut at an edge incident to any prescribed point, giving a path with that endpoint and with cost at most the tour cost. A singleton has a path of zero cost and serves as both endpoints. [Gordeev, Theorem 1.9](https://arxiv.org/html/2603.22010#S1)

For the cluster \(C_v\) near vertex \(v\), put \(\rho_v=\max_{x\in C_v}\|x-v\|_\infty\). All points of \(C_v\) fit in an axis-aligned cube of side \(\rho_v\), since their deviations from the vertex are inward. Choose a path in that cube beginning at a point of maximum \(\ell(x)=\|x-v\|_1\) in its cluster. The cost of the path is at most \(120\rho_v^3\) and its chosen endpoint has \(\ell(x)\ge\rho_v\).

## Four alternating corners

Write \(r=1/9\). Choose a uniform cyclic ordering of the four occupied corners and orient the four paths independently and uniformly. Concatenate the paths in that order. Write \(A\) for the sum over clusters of the mean of their two endpoint displacements \(\ell(x)\), so \(2A\ge\sum_v\rho_v\).

For an edge joining two paths at points \(p,q\), let \(S=\ell(p)+\ell(q)\), and let \(D\) be the part of \(S\) coming from the two coordinates in which the corner centers differ. Write \(E=S-D\). In each differing coordinate with inward displacements \(a,b\in[0,r]\),

\[
(1-a-b)^2\le 1-(2-2r)(a+b).
\]

Thus the squared separation \(T\) in the differing coordinates satisfies \(0\le T\le 2\) and \(T\le 2-(2-2r)D\). In the shared coordinate the squared separation is at most \(rE\), since \((a-b)^2\le r(a+b)\). The derivative of \(t^{3/2}\) on \([0,3]\) is less than 3, and \(T^{3/2}\le\sqrt2\,T\). The cost of the edge is at most

\[
2\sqrt2-\sqrt2(2-2r)D+3rE.
\]

For each coordinate, two of the three possible neighboring corners differ from a given corner in that coordinate. The neighboring corner is uniform among the three and independent of the endpoint assigned to it. Summing over the four joins, the expectations of the sums of \(D\) and \(E\) are \(4A/3\) and \(2A/3\), respectively. Consequently the expected join cost is at most

\[
8\sqrt2-2A\left[\frac23\sqrt2(2-2r)-r\right].
\]

The total path cost is at most \(120r^2\sum_v\rho_v\). At \(r=1/9\),

\[
\frac23\sqrt2(2-2r)-r-120r^2
=\frac{32\sqrt2-43}{27}>0.
\]

Using \(2A\ge\sum_v\rho_v\) shows that the expected cost of the full tour is strictly below \(8\sqrt2\) if any \(\rho_v>0\). Some tour costs at most this expectation. If all \(\rho_v=0\), the points are exactly the four alternating corners, and each tour has four edges of length \(\sqrt2\).

## Any occupied cube corners

Write \(r=1/16\) and let \(m\) be the number of occupied corners. For \(m=1\) the scaled tour bound gives \(120r^3<8\sqrt2\). For \(m\ge 2\), start with a tour of the occupied corners and replace each corner by its cluster path. If two different corners are at Hamming distance \(h\) (the number of coordinates in which they differ), the squared length of the join is at most \(h+(3-h)r^2\). The differences in the \(h\) coordinates are at most 1, and those in the other coordinates are at most \(r\). The same derivative bound gives a cost increase of at most \(6r^2\) per join. Thus the full cost is at most the corner-tour cost plus \(m(6r^2+120r^3)=27m/512\).

The following orders suffice.

- If \(m=2\), the cost is at most \(6\sqrt3\). If \(m=3\), each coordinate contributes at most 2 to the sum of squared edge lengths. Multiplying the resulting bound of 6 by the diameter \(\sqrt3\) gives the same cost bound.
- If \(m=4\) and the vertices are all of one parity, they form an alternating tetrahedron, so the preceding argument applies. With both parities present, omit a perfect matching containing all body-diagonal edges in the complete graph on the four corners. Such a matching exists because body diagonals are pairwise disjoint. The remaining four edges form a cycle and at least two change parity. Without body diagonals, these parity-changing edges have length 1 and the other edges have length at most \(\sqrt2\), giving cost at most \(2+4\sqrt2\).
- If \(m\ge5\), follow the cyclic Gray order \(000,001,011,010,110,111,101,100\), skipping unoccupied corners. A jump across \(g\) consecutive cube-edge steps has Hamming distance of the same parity as \(g\), and at most \(\min(g,3)\). Thus a gap of length \(1,2,3,4\) costs at most \(1,2\sqrt2,3\sqrt3,2\sqrt2\), respectively. The gaps sum to 8. For \(m=5\), their multisets are \((4,1,1,1,1)\), \((3,2,1,1,1)\), and \((2,2,2,1,1)\). The largest of the resulting bounds is \(3+2\sqrt2+3\sqrt3\). For \(m=6\) the bounds are \(5+3\sqrt3\) and \(4+4\sqrt2\). For \(m=7\) and \(m=8\) the bounds are \(6+2\sqrt2\) and \(8\).

When \(m\ne 5\), all the displayed bounds for non-tetrahedral corner tours are at most \(6\sqrt3\). Even adding \(27\cdot8/512\) leaves the cost below \(8\sqrt2\). When \(m=5\), the gap \(6\sqrt2-3\sqrt3-3\) exceeds \(57/200\), using \(\sqrt2>707/500\) and \(\sqrt3<1733/1000\). The added cost is at most \(135/512<57/200\). This proves the claimed strict bound for these other corner occupancies.

## Single-point insertion

A point \(p\) inside the closed ball with diameter \(ab\) can be inserted into a tour edge \(ab\) without increasing cost. Indeed \(\angle apb\ge90^\circ\), so

\[
|a-p|^3+|p-b|^3\le (|a-p|^2+|p-b|^2)^{3/2}\le |a-b|^3.
\]

A pair of short edges can also pass the test at an acute angle. For \(x=|a-p|>0\), \(y=|p-b|>0\) and \(\theta=\angle apb\), the law of cosines gives the exact no-increase criterion

\[
\cos\theta \le \frac{x^2+y^2-(x^3+y^3)^{2/3}}{2xy}.
\]

The rule depends on an edge being present in the tour. For example, take the boundary tour of a unit cube face and choose \(p\) at a corner of the opposite face. Both new edge lengths are at least 1 for every insertion into that tour, so each insertion raises the cost. The cluster construction allows the endpoints and cyclic order to be selected together.

To turn the neighborhood theorem into a universal proof, a sufficient next step would be to show that any configuration whose shortest tour exceeds \(8\sqrt2\) must lie in the proved neighborhoods, or to find a construction for the remaining configurations. The argument here establishes the neighborhood theorem analytically. Priority and independent review remain open.

The [next geometric reduction](geometric-reduction.md) gives necessary conditions on a maximizing counterexample and extends both corner bounds to allow an arbitrary additional cluster in the central cube.
