# Plane sections, thin slabs and paths on opposite faces

5 December 2026. Write \(F(X)\) for the minimum sum of cubed Euclidean edge lengths over cyclic orderings of a finite set in the unit cube. A two-point cycle counts its edge twice. Three analytic conclusions below hold independently of cardinality. The universal bound in [Gordeev's Question 4.1](https://arxiv.org/html/2611.03403#S4) remains unresolved here.

## Every coplanar set has cost at most \(6\sqrt3\)

The constant is sharp, since the tour on two opposite cube corners costs \(2(\sqrt3)^3\). The earlier triangle-container argument required a containing triangle with its vertices in the cube. Here the plane can cut out any polygon, including a hexagon.

**Rectangle estimate.** Suppose a planar point set of diameter at most \(D\) lies in a rectangle with squared diagonal \(R\). There is one tour with squared cost at most \(2R\) and cubed cost at most \(2RD\). Split the rectangle along a diagonal. On each of the two right triangles, use the path anchored at the ends of the diagonal with squared cost at most \(R\). Assign points on the common diagonal only once, keeping the diagonal endpoints as anchors. An empty half uses the direct diagonal. A half with one assigned point satisfies the same estimate by the diameter-circle inequality. Join the two paths at both anchors. If an anchor is artificial, shortcut it. At a rectangle corner, the two vectors to its current neighbors have nonnegative dot product, so this shortcut cannot increase squared cost. This holds again at the second anchor after the first shortcut. All surviving edges join actual points and have length at most \(D\). The singleton and two-point cases also follow directly. The path input is [Newman's theorem, reproduced as Lemma 6.1 by Balogh, Clemen and Dumitrescu](https://arxiv.org/html/2310.02839#S6).

**Enclosing rectangle.** Reflect and permute cube coordinates so the plane has equation \(tx+uy+z=c\), with \(0\le t\le u\le1\). An orthonormal pair of directions in the plane is proportional to \((0,1,-u)\) and \((1+u^2,-tu,-t)\). The width in the first direction is at most \((1+u)/\sqrt{1+u^2}\). Along the second direction the projection of a difference in the plane equals \(\Delta x\sqrt{1+t^2/(1+u^2)}\), by substituting \(\Delta z=-t\Delta x-u\Delta y\). Thus a containing rectangle has squared diagonal at most

\[
R=2+\frac{2u+t^2}{1+u^2}.
\]

If \(t+u\le1\), then \(t^2\le(1-u)^2\), giving \(R\le3\). The cube diameter gives \(D\le\sqrt3\), hence \(2RD\le6\sqrt3\).

If \(t+u>1\), put \(w=(1-t)/u\in[0,1)\). We claim \(D\le\sqrt{2+w^2}\). Every difference lies in the central polygon cut from \([-1,1]^3\) by \(t\Delta x+u\Delta y+\Delta z=0\). Squared norm attains its maximum at a vertex, where two coordinates have absolute value one. When those coordinates are \(x,y\), the remaining magnitude is \(u-t\), since \(t+u>1\). When they are \(x,z\) or \(y,z\), the remaining magnitudes are \((1-t)/u\) or \((1-u)/t\), respectively. The other sign choices exceed one. The first is bounded by \(w\) since \(u(u-t)\le1-t\), and the last is bounded by \(w\) since \((u-t)(1-u-t)\le0\).

The enclosing rectangle gets larger just as this diameter estimate gets smaller. More precisely,

\[
R-3=(1-w)\frac{u[2-u(1+w)]}{1+u^2}\le\tfrac23(1-w).
\]

The last step follows from \(3(2u-u^2)\le2(1+u^2)\), equivalent to \(5u^2-6u+2>0\). Thus

\[
2RD\le \tfrac23(11-2w)\sqrt{2+w^2}\le6\sqrt3.
\]

The derivative of the middle expression has the sign of \(-4+11w-4w^2\), which increases from negative to positive on \([0,1]\). The maximum is therefore at an endpoint. Its values are \(22\sqrt2/3\) and \(6\sqrt3\), and the first is smaller since \(968<972\). This completes the proof.

## A three-dimensional neighborhood of every plane

**Claim.** If every point of \(X\) is within Euclidean distance \(1/32768\) of a single plane, then \(F(X)<8\sqrt2\). The numerical thickness is a sufficient value.

Use the same plane coordinates and write \(m=16384\). The vertical difference between a point and the plane at its own \((x,y)\) is at most \(\sqrt{1+t^2+u^2}/(2m)<1/m\). Divide the horizontal unit square into \(m^2\) cells of side \(1/m\), assigning boundary points consistently. In a cell, the range of actual heights is at most \((t+u+2)/m\le4/m\). Each cell cluster fits in a cube of side \(4/m\). The scaled [Gordeev Theorem 1.9(2)](https://arxiv.org/html/2603.22010#S1) gives a local tour, and hence a path, of cost at most \(120(4/m)^3\). The combined internal cost is at most \(7680/m\). The one-cell case follows already from its local tour.

Choose one actual point in each occupied cell and project it vertically to the plane. These representatives are distinct and in a cube of side \(L=1+2/m\). By the proof in the preceding section, the same tour of representatives has cubed cost at most \(6\sqrt3 L^3\) and squared cost at most \(8L^2<9\), using \(R\le4\) in the unit cube. Write \(l_i\) for its edge lengths. There are at most \(m^2\) of them, so \(\sum_i l_i\le3m\) by Cauchy–Schwarz.

Visit the cluster paths in this cyclic order. Each actual endpoint lies within \(4/m\) of its own representative, since the coordinate differences are bounded by \(1/m,1/m,3/m\). A join has length at most \(l_i+8/m\). Expanding the cube and summing, the join cost in excess of the representative tour is at most

\[
3(8/m)\,9+3(8/m)^2(3m)+m^2(8/m)^3=1304/m.
\]

Consequently \(F(X)\le6\sqrt3(1+2/m)^3+8984/m<11<8\sqrt2\). For the first strict comparison one may use \(\sqrt3<26/15\), \((1+2/m)^3<1001/1000\), and \(8984/m<11/20\). The number of points in each cluster is unrestricted.

## Two opposite faces with freely chosen actual endpoints

**Claim.** On each of two opposite faces, suppose all its points lie in one closed triangular half of that face obtained by cutting along a diagonal. The halves may be chosen independently, and all their corners may be absent. Then \(F(X)\le8\sqrt2\). The four alternating corners attain equality.

Give each face path the two diagonal endpoints as temporary anchors. On one face write \(a,b\) for the distances from the anchors to the first and last actual points, using distance zero when an anchor is present. For a singleton both actual endpoints are that point. Newman's right-triangle bound gives

\[
\text{internal cubed path cost}\le\sqrt2(2-a^2-b^2).
\]

Indeed the anchored squared budget is 2 and actual path edges have length at most \(\sqrt2\). A singleton satisfies the budget by the diameter-circle inequality. If a face is empty, the planar bound suffices. For two nonempty faces let \(S\) sum all four squared terminal distances. The combined internal cost is at most \(4\sqrt2-\sqrt2 S\).

If the projected diagonals agree, pair the endpoints at corresponding anchors. For each join its squared projected length \(s\) satisfies \(s\le a_i^2+b_j^2\), because vectors from the same projected corner have nonnegative dot product. On \([0,2]\), convexity and the comparisons at both endpoints give \((1+s)^{3/2}\le2\sqrt2+\sqrt2 s\). The two joins cost at most \(4\sqrt2+\sqrt2 S\).

If the projected diagonals differ, one pairing joins horizontally adjacent anchors and the other joins vertically adjacent anchors in the projected square. In a horizontal pairing the horizontal difference is at most one. The two displacements from their anchors in the transverse coordinate have the same sign. The square of their difference is at most the sum of their squares, and also at most one. The resulting estimate for each join is

\[
\text{join cost}\le 2\sqrt2+K\big((\Delta y_i)^2+(\Delta y_j)^2\big),\qquad K=3\sqrt3-2\sqrt2,
\]

by the chord bound for \((2+v)^{3/2}\) on \([0,1]\). The vertical pairing uses the corresponding squared \(x\) displacements. The cheaper pairing therefore costs at most \(4\sqrt2+KS/2\). Since \(K/2<\sqrt2\), the total again meets the target. Each pairing connects the two paths into one cycle.

The prescribed-diagonal construction itself reaches a limit on a whole face. For the set consisting of the four square corners, a Hamiltonian path starting and ending at opposite corners has cost exactly \(2+2\sqrt2\), exceeding the internal budget \(2\sqrt2\) of a triangular half. A whole-face argument must allow another endpoint choice, another split, or share extra savings with the other face.

## Inserting additional points using the planar margin

Start with a coplanar tour as above and insert additional cube points in any order. If a new point is distance \(r\) from an existing point, split one edge at that existing point. The new short edge costs \(r^3\). The other replacement edge has length increased by at most \(r\), and cubing lengths in \([0,\sqrt3]\) is \(9\)-Lipschitz. Thus the increase is at most \(9r+r^3\); a singleton starting tour satisfies the same estimate. If the sum of attachment distances over all insertions is at most \(1/10\), the increase is at most \(9/10+1/1000\), smaller than \(8\sqrt2-6\sqrt3\). For example this applies if the extra points are joined to the original set by a rooted forest of that total Euclidean length, inserting parents before children.

The slab argument uses a separate local path for every occupied cell and works even when the total attachment length is large. For a full three-dimensional grid, the number of cells grows cubically in the reciprocal side length, cancelling the saving from the cubed local costs. The planar proof and its thickening leave genuinely three-dimensional sets of larger width open. Priority of these applications and independent review remain pending.
