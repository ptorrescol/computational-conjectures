# What ties can tell us about a maximizing cube-tour configuration

5 December 2026. This note uses the gradient condition from the [geometric reduction](geometric-reduction.md) for Gordeev's cubed-length tour problem. It gives an explicit obstruction to excluding ties geometrically and a further condition on a hypothetical counterexample above \(8\sqrt2\).

## An off-corner strict local maximum

Take the eight cube vertices and the cube center \(p=(1/2,1/2,1/2)\). Each tour has seven corner-to-corner edges of length at least 1, plus two edges from \(p\) of length \(\sqrt3/2\). The minimum is

\[
7+2(\sqrt3/2)^3=7+\frac{3\sqrt3}{4}<8\sqrt2.
\]

Equality in this lower bound is realized by splitting any edge of a Gray cycle through the cube corners and inserting \(p\). Every cube edge lies on such a cycle by cube symmetry. The resulting shortest tours realize every cube edge as the pair of corner neighbors of \(p\).

The center gradient for a tour whose two neighbors have midpoint \(m\) is \(3\sqrt3(p-m)\). Cube-edge midpoints occur in opposite pairs about \(p\) and affinely span three dimensions. Thus every nonzero displacement of \(p\) alone decreases the cost to first order for some shortest tour. These tied gradients contain the origin in the interior of their convex hull.

The same configuration is a strict local maximum even when the corners can move. Take the uniform average over all shortest tours. By central symmetry the mean gradient at \(p\) is zero. At each corner each gradient component points weakly outward. Every component of the mean points strictly outward, because each cube edge occurs in some shortest tour. To see the latter, take a Gray cycle containing the edge and insert \(p\) into a different edge of the cycle. Therefore any feasible direction that moves at least one corner gives a strictly negative derivative for the averaged cost, and hence for at least one shortest tour. Directions that move only \(p\) were handled above. The minimum of the finitely many active directional derivatives is continuous and negative on the compact set of feasible unit directions. It is uniformly negative there, which gives a strict local maximum by the uniform first-order remainder for this finite set of tours.

The tied-tour condition alone therefore permits a strict local maximum with an off-corner point. The example is already inside the region covered by the [central-cluster bound](geometric-reduction.md#adding-a-central-cluster) and provides no example above the conjectured bound. It uses nine fixed points and an explicit Gray cycle argument.

## A necessary condition on opposite faces

At a maximizing counterexample as in the [geometric reduction](geometric-reduction.md#extremizers-with-the-fewest-points), choose a convex combination of shortest tours whose mean gradient vanishes in all free coordinates. This is possible by the earlier gradient condition, including vacuously if every coordinate is fixed. For an unordered pair \(ab\) write \(w_{ab}\) for the total weight of tours containing that edge and \(\ell_{ab}=\|a-b\|\). Each point has total incident weight 2. The cubed-length cost of each tour in the combination is \(F\), the common shortest cost.

For coordinate \(j\) and any slice \(t\in(0,1)\), put

\[
J_j(t)=
\sum_{\substack{ab:\ a_j\le t<b_j\\\text{orient each crossing from low to high}}}
w_{ab}\ell_{ab}(b_j-a_j).
\]

Sum the signed contributions \(\sum_b w_{ab}\ell_{ab}(b_j-a_j)\) over all points \(a\) below or on the slice. Terms from edges with both endpoints there cancel, and the remaining sum is \(J_j(t)\). For \(0<a_j<1\) the contribution is zero by gradient balance. Hence \(J_j(t)\) is a constant \(J_j\), given by the sum of contributions at the \(a_j=0\) face. Using the points above the slice with the sign reversed gives the corresponding expression at the \(a_j=1\) face.

An edge crosses slices over an interval of length \(|a_j-b_j|\). Integrating the flux over \(t\in[0,1]\) and summing over \(j\) gives

\[
J_j=\sum_{ab} w_{ab}\ell_{ab}(a_j-b_j)^2,\qquad
J_1+J_2+J_3=\sum_{ab} w_{ab}\ell_{ab}^3=F.
\]

A point on either face contributes at most \(2\sqrt3\) to \(J_j\), because the incident weights sum to 2, the cube diameter is \(\sqrt3\), and the coordinate difference is at most 1. If \(F>8\sqrt2\), some \(J_j>8\sqrt2/3>2\sqrt3\). **On that axis, both opposite faces must contain at least two points.** In particular, if every axis has at least one face with a single contact, \(F\le6\sqrt3\) at such a stationary configuration.

The identity converts the desired localization into a quantitative question about the balanced edge weight crossing opposite faces. Ties and gradient balance alone allow off-corner local maxima. The remaining question is whether balanced shortest tours with cost above \(8\sqrt2\) can be forced into the covered neighborhoods. The arguments here await independent review and a priority check.

The [next flow argument](opposite-face-flow.md) uses shortest-tour exchanges to prove a sharp bound when a face has exactly two points and records the priority check.
