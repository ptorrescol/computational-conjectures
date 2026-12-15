# Normal sections and geometric bounds for thin point sets

5 December 2026. These results address two cases left by the [combined-flow bound](combined-flow-bound.md): more than four boundary points carrying flow, and contacts at Manhattan distance greater than 2. Each exclusion applies without an upper bound on the number of tour points.

## Bound the normal reach of each boundary source

Use the notation of the combined-flow argument. Let \(A\) be the points with \(I_a\ne0\) and put \(K=\operatorname{conv}(A)\). All tour points lie in \(K\). For each \(a\in A\), let \(C(a)\) be the coordinates fixed at cube faces, and define

\[
R_a=\max_{b\in K}\|a-b\|,\qquad
H_a=\max\{\|a-b\|_1:\ b\in K,\ b_j=a_j\text{ for every }j\notin C(a)\}.
\]

The second maximum measures the reach into the hull when the free coordinates of \(a\) are held fixed. Let \(\lambda_a=\sum_b c_{ab}>0\), where \(c_{ab}=w_{ab}\|a-b\|\). The mean neighbor \(\bar b_a=\lambda_a^{-1}\sum_b c_{ab}b\) lies in \(K\) and \(I_a=\lambda_a(a-\bar b_a)\). Balance forces \((\bar b_a)_j=a_j\) on the free coordinates. Consequently \(\|I_a\|_1\le\lambda_a H_a\) and \(\lambda_a\le2R_a\) by \(\sum_b w_{ab}=2\). The boundary identity now gives

\[
F=\tfrac12\sum_{a\in A}\|I_a\|_1\le\sum_{a\in A}R_a H_a.
\]

This improves the previous separate-maxima bound by using the free-coordinate restrictions simultaneously. For example, take \(u=15/16\), \(v=1/16\) and suppose the flow-carrying points are

\[
(0,0,0),\quad (1,u,u),\quad (u,1,u),\quad
(u,u,1),\quad (0,v,v).
\]

The Manhattan diameter is \(23/8\). The previous separate-maxima estimate is \(47\sqrt{706}/128+9\sqrt2/8>8\sqrt2\). Its first term comes from the origin and the three points with a coordinate at 1, each with \(R_a=\sqrt{706}/16\). Their maximum allowed displacement in boundary coordinates is \(23/8\) at the origin and 1 at each of the other three. The last point has \(R_a=9\sqrt2/8\) and boundary displacement at most 1. In contrast, throughout the hull any two coordinates differ by at most \(1/16\). At each noncorner source, fixing the two free coordinates allows the single boundary coordinate to move inward by at most \(1/8\). At the corner \(H_a\le3\), and in all cases \(R_a\le\sqrt3\). The new bound is \(F\le7\sqrt3/2<8\sqrt2\). This is a geometric exclusion for a hypothetical balanced configuration with those sources.

## Arbitrary finite point sets inside a triangle

**Claim.** If the points are contained in a triangle whose three vertices lie in the cube, the cubed tour cost is at most \(6\sqrt3\). In fact this constant is sharp over that family, since it includes the two opposite cube corners.

For a non-obtuse triangle with side lengths \(a,b,c\), Lemma 6.4 of Balogh–Clemen–Dumitrescu gives a tour of squared cost at most \(a^2+b^2+c^2\). In each coordinate the sum of the three squared side differences is at most 2. One way to see this is that for three values in \([0,1]\) the sum is convex in each value and takes values at most 2 at all binary triples. Thus the squared cost is at most 6. Every edge length is at most \(\sqrt3\), so the cubed cost is at most \(6\sqrt3\). [Balogh–Clemen–Dumitrescu, Lemma 6.4](https://arxiv.org/html/2310.02839#S6)

If the triangle is obtuse with longest side of length \(c\), the vertex opposite that side lies inside its diameter circle. Extend the ray from one endpoint of the longest side through the opposite vertex up to the circle. This produces a containing right triangle with the same hypotenuse. The container need not stay in the cube. The right-triangle path bound of Newman, stated in Lemma 6.1 of Balogh–Clemen–Dumitrescu, gives a path of squared cost at most \(c^2\). Closing it costs at most another \(c^2\). Since \(c\le\sqrt3\), the cubed cost is again at most \(6\sqrt3\). For collinear points, monotone order gives cubed path cost at most the cube of the span, and closing doubles the bound. [Right-triangle path bound](https://arxiv.org/html/2310.02839#S6)

In particular, at most three flow-carrying boundary points suffice for the sharp conjectured bound regardless of their Manhattan separation, because the whole configuration lies in their convex hull.

## Arbitrary finite point sets near a segment

**Claim.** If each point is within \(1/32\) in maximum norm of a single line segment in the unit cube, the set has a tour of cost strictly below \(8\sqrt2\).

Parametrize the segment linearly by \(t\in[0,1]\), and assign each point one parameter witnessing the distance condition. Divide the parameter interval into 16 equal parts. The points assigned to any part fit in an axis-aligned cube of side \(1/16+2/32=1/8\). A path through those points costs at most \(120(1/8)^3=15/64\), using the scaled tour bound and removing one edge. Visit the occupied parts in order, following the path within each part. [Gordeev, Theorem 1.9](https://arxiv.org/html/2603.22010#S1)

If \(k\) parts are occupied, each joining endpoint is within Euclidean distance \(\sqrt3/16\) of the segment point at the midpoint parameter of its part. A forward jump across a midpoint parameter gap \(g\) therefore costs at most \(3\sqrt3(g+1/8)^3\). For \(k\ge3\), the \(k-1\) gaps are at least \(1/16\) and sum to at most \(15/16\). By convexity the sum of the cubed upper estimates is maximized by taking all but one gap equal to \(1/16\) and assigning the remaining budget to the last gap. The closing edge costs at most \(3\sqrt3\). Thus the total is at most

\[
3\sqrt3\left[1+\left(\frac{19-k}{16}\right)^3
 +(k-2)\left(\frac3{16}\right)^3\right]+\frac{15k}{64}.
\]

This expression is convex in \(k\) on \([3,16]\) and its values at both endpoints are less than \(8\sqrt2\), as follows from \(\sqrt3<7/4\) and \(\sqrt2>707/500\). If \(k=2\), the two joins cost at most \(6\sqrt3\) and the two paths at most \(30/64\). If \(k=1\), the scaled tour bound applies directly.

The maximum-norm neighborhood of a segment is convex, so the same exclusion applies to a maximizing configuration whose flow-carrying points lie in such a neighborhood even when there are arbitrarily many of them.

These are geometric exclusions. The joint flow bound for broadly dispersed contacts remains open. Independent review and priority checking of the specific new applications are pending.

The [next argument](inward-reach-and-cube-edges.md) shows that the unweighted normal-section budget can be unbounded even for balanced shortest tours, and gives a direct tour bound for points along the cube edges.
