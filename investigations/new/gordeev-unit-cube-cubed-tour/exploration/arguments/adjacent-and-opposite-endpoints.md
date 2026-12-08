# Joint endpoint choices on opposite cube faces

8 December 2026. Project both faces onto the same unit square. Distances within a face are Euclidean. A join of projected length \(d\) costs \((1+d^2)^{3/2}\). The unrestricted target remains open in this investigation.

## A common pair of adjacent corners

Draw the four triangles whose bases are the sides of the square and whose shared vertex is its center. Choose a side \(AB\), and write the other three sides in order as \(AC,CD,DB\). Suppose on each face all points can be assigned to the three closed triangles based on those other sides, with an actual point in each of the two terminal triangles \(AC,DB\). For occupied square corners use the corner in its natural position on the path; a corner counts as an actual point of an incident terminal triangle. Other shared-boundary points are assigned only once. Then the two-face tour costs at most \(8\sqrt2\). The middle triangle can be empty, and the number of points is arbitrary.

On each face use the anchored right-triangle paths along \(AC,CD,DB\) in that order. Their combined squared cost is at most 3. An empty triangle uses its base, and a singleton satisfies the squared bound by the diameter-circle inequality. Delete artificial intermediate corners by shortcutting. Each such shortcut preserves the squared upper bound because all square points, viewed from a corner, lie in a right angle. Retain the anchors \(A,B\) until this is done. This constructs the adjacent-endpoint path; its planar squared budget also follows from the construction in [Balogh–Clemen–Dumitrescu, Lemmas 6.1 and 6.6](https://arxiv.org/html/2310.02839#S6).

Trim any artificial terminal anchors. At each end let \(r\) denote the distance from the anchor to its first actual point (zero for a present anchor). The occupancy assumption places this point in the corresponding terminal triangle, even after the intermediate shortcuts. Thus \(r\le1\). Write \(S\) for the sum of all four squared terminal distances, counting both faces. The remaining face paths have total cubed cost at most \(\sqrt2(6-S)\), because every face edge has length at most \(\sqrt2\).

Join the actual endpoints corresponding to \(A\) across the faces, and likewise at \(B\). At either anchor the two projected vectors lie in the same 45-degree wedge. If their lengths are \(r,t\), the cosine law gives squared projected separation \(s\le\max(r^2,t^2)\le1\). Hence the join costs at most \(\sqrt2(1+s)\le\sqrt2(1+r^2+t^2)\). Adding both joins yields \(8\sqrt2\). Neither adjacent anchor has to belong to the input.

For comparison, taking a point in the relative interior of each of the three retained sides gives a set that can straddle both square diagonals (for instance the three side midpoints with the point on the top side shifted slightly if desired). Families like this can use the adjacent construction even when the previous [opposite-endpoint construction](plane-sections-and-free-endpoints.md) cannot be used on both faces. The new argument requires the same omitted sector on the two faces. If all four open sectors contain points on a face, it cannot supply this certificate.

## One face completely unrestricted

Write \(k=(3\sqrt3-1)/2\). On one face choose any Hamiltonian path of cubed cost \(P\). If its endpoints have absolute coordinate differences \(x\ge y\) after sorting, set \(H=2x+y-x^2-y^2\). On the opposite face take a squared-cost-at-most-four tour and cut a longest edge. Write \(l\) for that edge's length and \(H'\) for its corresponding endpoint expression. The remaining cost is at most \(f(l)=l(4-l^2)\). The [joint-budget proof](joint-two-face-budget.md) gives both a pairing costing at most \(6\sqrt3-k(H+H')\) and the scalar inequality \(f(l)-kH'\le3-k\). The pairing only uses the two pairs of endpoint positions. The chosen path on the first face need not come from cutting a tour. In particular,

\[
F\le (9\sqrt3+7)/2+P-kH.
\]

Thus \(P\le kH\) suffices for a bound strictly below \(8\sqrt2\), for every set on the opposite face. Empty faces use the planar theorem, and a singleton on the unrestricted face uses a zero-length cut and path.

For points on any segment in the chosen face, take monotone order. If the span between extreme actual points is \(b\), the path costs the sum of the cubed successive gaps, at most \(b^3\). For \(b\le1\), \(H\ge2b-b^2\ge b^3\). For \(1\le b\le\sqrt2\), \(H\ge1\), as proved in the joint-budget argument. Consequently every such segment of span at most \(k^{1/3}\) is covered, as is any longer segment of span at least one whose cubed gaps sum to at most \(k\). For example, on a complete face diagonal, the presence of its midpoint bounds that sum by \(2(\sqrt2/2)^3=1/\sqrt2\) regardless of additional points on the diagonal.

The condition does not hold automatically. A face consisting only of its two diagonal corners has \(P=2\sqrt2\) and \(H=1\). Combining it with an opposite face occupying all four open sectors escapes the common-sector argument as well. A natural remaining test is a diagonal pair opposite an arbitrary square set, with the opposite path chosen specifically for those two corners. This example diagnoses the estimates; it does not establish a violation of the conjecture. These applications await independent review and a priority check. No point-set search was used.
