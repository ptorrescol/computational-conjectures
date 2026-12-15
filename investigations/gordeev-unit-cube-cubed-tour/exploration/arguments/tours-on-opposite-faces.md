# Joining tours on two opposite cube faces

5 December 2026. A tour costs the sum of its cubed Euclidean edge lengths. Work with two layers at unit separation and identify their projections with the same unit square. These constructions apply without a bound on the number of points.

Two facts from Newman are used below. In the unit square there is a tour whose sum of squared edge lengths is at most 4. In a right triangle there is a path through the assigned points, starting and ending at the two hypotenuse endpoints, whose sum of squared edge lengths is at most the square of the hypotenuse. The path uses the assigned points and the two endpoints. [Balogh–Clemen–Dumitrescu, introduction and Lemma 6.1](https://arxiv.org/html/2310.02839)

## Both faces contain their four corners

**Claim.** Any finite set on these two faces containing their eight corners has cubed tour cost at most \(8+2\sqrt2<8\sqrt2\).

On each face join the square center to its four corners, giving four right triangles. Assign points on a shared boundary to just one triangle, and use the square corners as path endpoints. In each triangle the hypotenuse is a side of the square and has length 1. The squared path bound is 1, each path edge has length at most 1, and its cubed cost is at most 1. Concatenating the four paths gives a face tour of cubed cost at most 4. The center is a tour vertex only if it is in the input.

Choose the same corner and departing side on both faces. Cut the first edge of the corresponding triangular path on each face. Join the two corresponding corners vertically, and join the two former neighbors across the faces. This connects the two remaining paths into one tour.

Let \(a,b\) be the two deleted edge lengths, and \(r=\max(a,b)\le 1\). The two neighbors lie in the same \(45^\circ\) projected wedge at the common corner. Their projected separation is at most \(r\): if \(a\ge b\), its square is at most \(a^2+b^2-ab\le a^2\) by the cosine rule. Hence the net increase in cost is at most

\[
1+(1+r^2)^{3/2}-r^3\le 2\sqrt2.
\]

The function on the left is increasing on \([0,1]\), with derivative \(3r(\sqrt{1+r^2}-r)\). This yields the claim.

The same method gives cost strictly below \(8\sqrt2\) when the corners are replaced by distinct representatives in their respective faces within Euclidean distance \(1/320\). Temporarily substitute the exact corners for the representatives, using any actual corner as its own representative. After constructing the tour, move those eight vertices to the representatives. The cube distance range \([0,\sqrt3]\) makes the cubic cost \(9\)-Lipschitz in the edge length. The sum of endpoint displacements across all edges is at most \(16/320\), so the added cost is at most \(9/20<6\sqrt2-8\).

## One face contains a single point

**Claim.** If one face contains a single point \(q\), arbitrary finite sets on the other face can be joined to it with cubed cost at most

\[
\frac{9\sqrt3+7}{2}<8\sqrt2.
\]

If the other face has fewer than two points the diameter bound suffices. Otherwise choose a face tour of squared cost at most 4 and cut a longest edge \(pr\) of length \(l\). Every remaining edge has length at most \(l\). The remaining cubed path cost is therefore at most \(l(4-l^2)\). Join the path endpoints through \(q\).

For fixed \(p,r\), the sum of the two join costs is convex in the projection of \(q\). It is bounded by the maximum over its four possible square-corner projections. Reflect coordinates so the corner under consideration is \((0,0)\), and let \(p,r\) now denote the planar positions. Put \(\delta_p=2-\|p\|^2\), \(\delta_r=2-\|r\|^2\), and \(k=(3\sqrt3-1)/2\). The chord bound for the convex function \((3-\delta)^{3/2}\) on \(0\le\delta\le2\) gives a total join cost at most \(6\sqrt3-k(\delta_p+\delta_r)\).

In each coordinate the two numbers differ by \(d=|p_i-r_i|\). For fixed \(d\), their squared sum is maximized at \(1,1-d\), so their combined deficit from 2 is at least \(2d-d^2\), and is also at least \(d\). Summing over the coordinates gives

\[
\delta_p+\delta_r\ge 2l-l^2,\qquad
\delta_p+\delta_r\ge l.
\]

For \(0\le l\le1\), use the first inequality. The amount by which the resulting total bound exceeds \(6\sqrt3\) is at most

\[
(4-2k)l+kl^2-l^3\le 3-k.
\]

Subtracting the polynomial from \(3-k\) gives \((1-l)[3-k+(k-1)l-l^2]\). The bracket is concave in \(l\) and positive at both endpoints. For \(1\le l\le\sqrt2\), the second deficit bound gives the polynomial \((4-k)l-l^3\), which is decreasing there since \(k>1\) and equals \(3-k\) at 1. Thus the bound holds for every corner projection and hence for \(q\) itself. The absolute bound is \(6\sqrt3+3-k=(9\sqrt3+7)/2\).

## Coincident projections, and opposite triangular halves

If both faces contain the same set of projected positions, use the same planar squared-cost tour on both and cut the same longest edge. When both layers are singletons, the cost is 2. Otherwise the resulting paths have cubic cost at most \(l(4-l^2)\le16/(3\sqrt3)\) each. The two joins can be vertical, giving total cost at most \(2+32/(3\sqrt3)<8\sqrt2\). The two-point planar tour is treated as an edge traversed twice, so cutting it leaves a path of one edge.

If each face's points lie in a half-square right triangle and the two hypotenuse endpoints on each face belong to the point set, use the path anchored at those endpoints. Each path costs at most \(2\sqrt2\) because the triangle has diameter \(\sqrt2\) and the squared path budget is 2. If the projected diagonals agree, use vertical joins. If they differ, the two joining edges have length \(\sqrt2\). Either way the total is at most \(8\sqrt2\). The four alternating corners alone attain the latter cost.

The two projections can also be unrelated if each fits in some square of side \(1/2\). Scaling the longest-edge deletion argument to side \(1/2\) gives path cost at most \(2/(3\sqrt3)\) on each face. Any choice of the two joins has cost at most \(6\sqrt3\), giving a total at most \(58/(3\sqrt3)<8\sqrt2\). A singleton path costs zero.

## The unrestricted two-face case

The constructions above cover full face interiors when the corners are occupied, and some cases with missing corners. For two unrestricted and different projections, a pair of planar tours with squared budgets at most 4 gives a bound on the paths after a cut, but those budgets do not locate the endpoints relative to each other. Even two projected unit cuts can lie on opposite sides of the square: the separate residual estimates allow 3 per face and the joins can then cost \(4\sqrt2\) together, so these estimates alone yield \(6+4\sqrt2>8\sqrt2\). An unrestricted proof needs joint control of the residual path costs and the location of their endpoints, or a different construction. No fixed-size search was used. The specific applications await independent review and a priority check.

The [next argument](joint-two-face-budget.md) gives a joint unrestricted upper bound of \(7+3\sqrt3\) and proves that a squared-cost cap alone on arbitrary chosen face tours does not force any sharp two-join patch.
