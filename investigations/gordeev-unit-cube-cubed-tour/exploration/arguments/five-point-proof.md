# Cubed tour lengths for five points in the unit cube

**Theorem.** For every set of five distinct points in the three-dimensional unit cube, some Hamiltonian cycle has sum of cubed Euclidean edge lengths strictly less than $8\sqrt{2}$. The supremum over all such sets is $8\sqrt{2}$.

The proof combines a geometric reduction with a finite check using integer arithmetic. The bound is the one proposed in the three-dimensional part of Balogh–Clemen–Dumitrescu's Conjecture 5.5 and restated in Gordeev's Question 4.1. [Balogh–Clemen–Dumitrescu](https://doi.org/10.1007/s00453-024-01257-w) · [Gordeev's question](https://arxiv.org/html/2611.03403#S4).

## Reduce to seven boxes

Label the points $0,1,2,3,4$. In each coordinate of positive range $[a,b]$, replace every value $t$ by $(t-a)/(b-a)$. Since $b-a\le 1$, no absolute coordinate difference decreases. If the range is zero, assign $0$ and $1$ to any two different labels and leave the other values in $[0,1]$. This too preserves or increases every absolute coordinate difference. Consequently, every tour in the transformed configuration has cost at least that of the corresponding original tour. Distinct original points stay distinct.

For each coordinate, choose one label on the face with value $0$ and one on the opposite face with value $1$. These three unordered pairs form a multigraph with three edges on the five labels. Coordinate reflections choose the order of the ends independently. Permuting coordinates and relabeling points reduce the multigraph to one of seven types.

| Three pairs | Form | Certified boxes | Deepest bisection |
| --- | --- | ---: | ---: |
| $01,01,01$ | One triple edge | 102 | 11 |
| $01,01,02$ | Double edge and adjacent edge | 116 | 11 |
| $01,01,23$ | Double edge and disjoint edge | 104 | 9 |
| $01,02,03$ | Three-edge star | 141 | 12 |
| $01,12,23$ | Three-edge path | 126 | 9 |
| $01,02,12$ | Triangle | 116 | 9 |
| $01,12,34$ | Two-edge path and disjoint edge | 87 | 9 |

For three distinct edges, any connected graph with three edges is a triangle or a tree on four vertices. In the disconnected case, a two-edge path and a disjoint edge fit on five labels, while three disjoint edges require six. Together with the repeated-edge cases, this exhausts the possibilities. Each representative has six fixed coordinate values and nine free values ranging over $[0,1]$.

## Certify each box

For a fixed tour, its cost is a sum of functions of the form $\lVert p_i-p_j\rVert_2^3$, which are convex in the coordinates. A fixed average of tour costs is also convex. If such a function is at most $8\sqrt{2}$ at every vertex of a box, convexity gives that bound throughout the box. At every configuration the minimum tour cost is at most any average of tour costs.

For each box, the verifier tries all 12 individual tours and, for each of the 10 edges, the average of the six tours containing that edge. It seeks a single candidate satisfying the bound at all 512 vertices of the box. It requires a strict bound at each vertex with five distinct points. When no candidate passes, it bisects the first longest side and checks both halves. Every starting box is fully covered by certified boxes. There are 792 certified boxes, of which 638 use an individual tour and 154 use an average. All endpoints are multiples of one quarter.

At a box vertex, write each squared edge length as $q/16$ for an integer $0\le q\le 48$. For a candidate averaging $m$ tours, multiply the comparison by $64m$. The edge terms become integer multiples of $q\sqrt q$, and the target becomes $512m\sqrt{2}$. Terms with $q=2a^2$ are exact multiples of $\sqrt2$ and are subtracted from the target. For every other term, an integer square-root search gives an upper bound on $10^6\sqrt q$ rounded up, and the same search gives a lower bound on $10^6\sqrt2$ rounded down. Integer comparison with these bounds certifies strict inequality whenever the remaining target coefficient is positive and the upper bound on the sum is at most its lower bound. If both sides are exactly zero after subtraction, equality is accepted only at a vertex with coincident points. The rounding therefore cannot turn a failed inequality into a successful certificate.

Each candidate is strictly convex in the nine free coordinates of its starting box. Indeed, the function $u\mapsto\lVert u\rVert_2^3$ is strictly convex, and the edges with positive coefficient contain a connected tour. If two configurations had the same edge vectors on all these edges, they would differ only by a translation. The fixed face coordinates force that translation to be zero. Thus any point of a certified box that is distinct from its vertices satisfies a strict bound by strict convexity. At a box vertex with five distinct points, the integer check supplies the strict bound directly. This proves the claimed strict inequality for all five distinct points.

## Sharpness

The four alternating cube corners $000,011,101,110$ form a tetrahedron with every edge of length $\sqrt2$. Add a fifth point distinct from the corners and let it approach one of them. At the limit all 12 labeled tour costs are at least $8\sqrt2$, and a tour that visits the coincident labels consecutively attains $8\sqrt2$. The minimum of the 12 costs is continuous, so the costs of the shortest tours approach $8\sqrt2$. [Tetrahedron construction in Balogh–Clemen–Dumitrescu, §2.1](https://doi.org/10.1007/s00453-024-01257-w).

Run the [verifier](../verify-five-point.mjs) from the investigation directory with Node.js. The finite check finished locally in under two seconds with Node.js 24.

```text
node exploration/verify-five-point.mjs
```
