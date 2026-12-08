# Cube-tour costs for two through six points

Let \(M_n\) be the supremum, over sets of \(n\) distinct points in the unit cube, of the minimum sum of cubed Euclidean tour-edge lengths. A two-point tour counts the edge twice.

| \(n\) | \(M_n\) | Is it attained? | Basis for the upper bound |
|---|---:|---|---|
| 2 | \(6\sqrt3\) | Yes, by opposite cube corners | Cube diameter |
| 3 | \(6\sqrt3\) | No | Bound on the sum of squared triangle-edge lengths |
| 4 | \(8\sqrt2\) | Yes, by either alternating-corner tetrahedron | Exact 30-box certificate |
| 5 | \(8\sqrt2\) | No | Exact 792-box certificate |
| 6 | \(8\sqrt2\) | No | Exact 19,563-box certificate |

For two points the largest possible distance is \(\sqrt3\). For three points the tour uses all three edges. In one coordinate, the sum of the three squared pair differences is at most 2, since this convex function on \([0,1]^3\) is at most 2 at all eight corners. Hence the sum of squared Euclidean distances is at most 6. Multiplying by the diameter bounds the cubic sum by \(6\sqrt3\). Equality would require every positive pair distance to equal \(\sqrt3\), which is impossible for three distinct points. Move the third point arbitrarily close to one endpoint of a cube diagonal to approach the bound.

## What the public papers establish for four

Balogh, Clemen and Dumitrescu, Theorem 1.3(i) and §2.1, exhibit the tetrahedron \(000,011,101,110\), whose tours all cost \(8\sqrt2\). This establishes a lower bound. Their fixed-size upper bounds in Theorem 6.7 do not match it at \(n=4\), \(k=3\). Their Conjecture 5.5 proposes a matching bound uniform in the number of points. Gordeev repeats the construction in Example 1.5 and states the general bound as Conjecture 1.6. A targeted search for a sharp upper bound at exactly four points located no separate proof. Priority remains provisional. [Balogh–Clemen–Dumitrescu](https://doi.org/10.1007/s00453-024-01257-w) · [Gordeev, §1](https://arxiv.org/html/2603.22010#S1)

The [four-point checker](../verify-four-point.mjs) verifies a fixed table with 30 boxes and six face-contact patterns by the same stretching and convexity argument as in the [five-point proof](five-point-proof.md). Four labels exclude both a two-edge path plus a disjoint edge and three disjoint edges from the contact list. Every box uses an individual tour or a mean of two tours. The upper bound is exact by integer square-root enclosures. The only box corners where the check accepts equality are alternating-corner tetrahedra. Strict convexity excludes equality at all nonvertices after normalization. An actual extremizer must already span every axis, since every tour of an alternating-corner tetrahedron crosses each axis and any nontrivial stretching increases its cost.

## What five and six have in common

At a configuration with all four alternating corners occupied and some labels coinciding, a tour costs exactly \(8\sqrt2\) if and only if it visits each set of coincident labels consecutively on the cycle. Fewer than four inter-corner edges cannot visit all four locations, and any extra transition raises the cost. Every tour in a certifying mean at a tight corner must therefore preserve the blocks. Which edges specify the block may vary.

- Five labels give one duplicated corner. Of 76 tetrahedral box-corner incidences in the five-point certificates, 70 use a mean over tours through the edge joining the coincident labels. Six use a single tour.
- Six labels give either a triple at one corner or doubles at two corners. All 484 tetrahedral box-corner incidences in the six-point certificates use two-edge means. At 364 incidences both prescribed edges join coincident labels. In the other 120, the required edges still force each block to be consecutive. The overall six-point certificate uses 16,559 individual tours, 140 one-edge means, and 2,864 two-edge means. These are counts of the chosen certificates rather than a lower bound on the number of boxes any approach must use.

The incidences count labeled box corners across charts. They can represent the same unlabeled geometric configuration. They cover the exactly tetrahedral corners, with repeated labels allowed. No conclusion about globally near-extremal arrangements away from these corners follows from the count. [Six-point certificate](six-point-proof.md)

## A neighborhood bound for any fixed \(n\)

Let \(n\ge4\), \(r=1/(5\sqrt n)\), and let \(v_1,\ldots,v_4\) be the four alternating corners. Suppose each point lies within coordinate distance \(r\) of some \(v_i\), and all four clusters \(C_i\) are occupied. Then the point set has a tour of cost at most \(8\sqrt2\), with strict inequality if any point differs from its corner.

Choose a uniformly random cyclic order of the four corners and, independently, a uniformly random order of the labels in each cluster. Visit each cluster consecutively. Write \(\ell(p)=\|p-v_i\|_1\) for \(p\in C_i\), \(L=\sum_p\ell(p)\), and \(A=\sum_i |C_i|^{-1}\sum_{p\in C_i}\ell(p)\).

For an inter-cluster edge \(pq\), write \(S=\ell(p)+\ell(q)\), and let \(D\) be the part of \(S\) coming from the two coordinates in which the two corner centers differ. In a differing coordinate the squared separation is \((1-a-b)^2\), where \(a,b\in[0,r]\) are the inward deviations. Since \(a+b\le1\), this is at most \(1-(a+b)\). The sum \(T\) of the two squared differences satisfies \(T\le2-D\) and \(T^{3/2}\le\sqrt2\,T\). The squared difference in the one shared coordinate is at most \(r(a+b)\). The derivative of \(t^{3/2}\) is less than 3 on \([0,3]\), so the edge cost is at most \(2\sqrt2-D+3rS\).

Each cluster has two inter-cluster endpoints, each uniform over its labels. Conditional on a corner, either neighboring corner is uniform among the other three, and two of those three differ in any given coordinate. Thus the expected sums of \(S\) and \(D\) over the four inter-cluster edges are \(2A\) and \(4A/3\), respectively. The expected inter-cluster cost is at most \(8\sqrt2-2(2/3-3r)A\).

Within one cluster, \(\|p-q\|_2^2\le3r^2\) and \(\|p-q\|_2\le\ell(p)+\ell(q)\). Each label has at most two within-cluster tour neighbors, so the total within-cluster cost is at most \(6r^2L\). Since \(A\ge L/n\), \(r\le1/10\), and \(6r^2=6/(25n)\), the expected total cost is strictly below \(8\sqrt2\) when \(L>0\). Some tour has cost at most this expectation.

This neighborhood covers every way of distributing the extra points among the four corner clusters. The radius depends on \(n\). The upper bound for configurations outside these neighborhoods remains a separate problem for larger sizes. No seven-point run was started in this comparison.

The [subsequent corner-neighborhood argument](corner-neighborhood-bound.md) gives a radius of \(1/9\) independent of \(n\) for the four alternating clusters, and \(1/16\) for any combination of occupied corner neighborhoods.
