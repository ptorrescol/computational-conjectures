# Inward reach and tours through the cube edges

5 December 2026. A tour costs the sum of the cubes of its Euclidean edge lengths. This note tests the [normal-section flow bound](normal-sections-and-thin-sets.md) and gives a direct tour construction for a different family.

## Balanced shortest tours can have unbounded total inward reach

For any integer \(m\ge2\), take the two opposite cube faces \(x=0\) and \(x=1\). On each face, subdivide every perimeter side into \(m\) equal intervals and take the \(4m\) resulting distinct points. The subdivisions agree under projection between the faces.

Each tour has at least two edges between the faces, each of length at least 1. The other edges have length at least \(1/m\), since the planar coordinates of all points on a face are grid multiples of \(1/m\). The cubed cost is at least

\[
2+\frac{8m-2}{m^3}.
\]

Equality holds by using the perimeter cycle on each face, cutting a corresponding pair of perimeter edges, and reconnecting their endpoints across the faces by two parallel edges of length 1. Average over the \(4m\) choices of the perimeter edge being cut.

Every perimeter edge in a face then has the same positive weight, and each point has a positive weight \(2/(4m)\) on the edge to its opposite-face copy. At a point in the interior of a cube edge, its two perimeter neighbors have opposite differences \(1/m\) in its one free coordinate, so their gradient contributions cancel. Its opposite-face copy agrees in that coordinate. All coordinates at a cube corner are fixed. The average is therefore balanced in all free coordinates and every point supplies or receives nonzero flow in the \(x\)-direction.

For every flow-carrying point \(a\), its opposite-face copy lies in the section of the convex hull with \(a\)'s free coordinates fixed. Thus \(H_a\ge1\) and \(R_a\ge1\) in the normal-section bound, and

\[
\sum_{a\in A} R_aH_a\ge8m.
\]

The actual total flow equals the shortest cost, which tends to 2. Hence shortest-tour optimality and free-coordinate balance together cannot bound the unweighted section budget by an absolute constant. The total vertical edge weight is exactly 2. Paying attention to which edges carry the flow is essential. The family has not been shown to be a family of local maxima.

## A direct bound with all cube corners present

**Theorem.** A finite set consisting of all eight cube corners and arbitrarily many points on the twelve cube edges has a tour of cubed cost at most

\[
\frac{11+5\sqrt5}{2}<8\sqrt2.
\]

Use the cube-edge cycle

\[
000,\ 001,\ 011,\ 010,\ 110,\ 111,\ 101,\ 100,\ 000.
\]

The four unused cube edges form a matching. Assign each interior point of an unused edge to its nearer corner, breaking a midpoint tie arbitrarily. Each corner receives one such list supported on a segment of length at most \(1/2\). The lists at the two ends of each of the following four cycle edges point along parallel rays in the same direction:

\[
001\!-\!011,\quad 010\!-\!110,\quad 111\!-\!101,\quad 100\!-\!000.
\]

Every list is associated with just one of these four edges. On each of the other four cycle edges, visit the intervening edge points in monotone order. Its path cost is at most 1, since the nonnegative lengths sum to 1 and the sum of their cubes is at most the cube of their sum.

For one of the four paired edges, identify its endpoints with \(a=(0,0)\), \(b=(1,0)\) in the plane containing the two parallel rays, and let \(r,t\le1/2\) be the furthest assigned distances from \(a,b\) along those rays. A missing list has distance 0. If the base segment has no intervening points, go up the first list in order, cross to the furthest point of the second, and descend the second list to \(b\). Its cost is at most

\[
r^3+t^3+(1+(r-t)^2)^{3/2}\le\frac14+(5/4)^{3/2}.
\]

If there are intervening base points, let \(x\le y\) be the first and last of their coordinates on the base. Go up the first list, jump to \(x\), follow the base points in order to \(y\), jump to the furthest point of the second list, and descend it to \(b\). The cost is at most

\[
r^3+t^3+(x^2+r^2)^{3/2}+(y-x)^3+((1-y)^2+t^2)^{3/2}.
\]

The last three terms are convex in the nonnegative gaps \(x,y-x,1-y\), whose sum is 1. At a simplex vertex all the base length is in a single gap. In the middle-gap case the whole expression is \(1+2r^3+2t^3\le3/2\); the other two cases give at most \((5/4)^{3/2}+3/8\). The latter also bounds the case with no base points.

Concatenate the eight paths. The four ordinary paths use cost at most 4 and the four paired paths use at most \(4((5/4)^{3/2}+3/8)\), giving the stated result. Each point occurs once on the cycle, counting a shared corner of two paths only once.

## Corners can be replaced by nearby points

The construction also applies when each cube corner has a distinct representative within Euclidean distance \(1/1024\), and every point except the representatives lies on a cube edge. Choose a corner as its own representative whenever it belongs to the point set. Remove the representatives and insert the corresponding exact corners temporarily. Apply the construction above, then move each temporary corner to its representative, keeping the tour order.

The change of an edge length is at most the sum of the displacements at its endpoints. Cubing is \(9\)-Lipschitz on the range \([0,\sqrt3]\) of cube distances, and each representative occurs on two edges. Thus the increase of cubed cost is at most \(144/1024=9/64\). The resulting bound is still below \(8\sqrt2\), by \(\sqrt5<9/4\) and \(\sqrt2>707/500\).

The cube-edge construction allows points along entire edges and arbitrarily many spread-out boundary contacts. Arbitrary occupancy without nearby corner representatives and arbitrary points in the interiors of faces remain outside this construction. The general conjecture remains open. The arguments await independent review and a priority check.

The [next construction](tours-on-opposite-faces.md) admits arbitrary points inside two opposite faces when their corners are represented, and also handles several cases with missing corners.
