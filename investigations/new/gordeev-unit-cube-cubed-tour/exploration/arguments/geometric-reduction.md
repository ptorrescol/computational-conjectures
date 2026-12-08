# Geometric restrictions on a minimal counterexample

5 December 2026. Write \(B=8\sqrt2\) and let \(F(X)\) be the least sum of cubed Euclidean edge lengths over tours of \(X\) in the unit cube. These arguments apply without specifying a size to search. They give necessary extremal conditions and extend the geometric exclusion to sets with a central cluster.

## Extremizers with the fewest points

Suppose a counterexample exists. Let \(n\) be the least size with \(F(X)>B\) and choose a maximizing \(n\)-tuple, allowing repeated labels for compactness. Its points are distinct. If a pair coincided, an optimal tour of the smaller set could visit the duplicate consecutively at zero additional cost, and that tour would cost at most \(B\).

Each coordinate takes both values 0 and 1 somewhere in the tuple. If it has positive span less than 1, rescaling that coordinate to span \([0,1]\) strictly increases the cost of every tour. Each tour contains an edge crossing between distinct coordinate values. If the coordinate is constant, moving just one point in that coordinate also strictly increases every tour.

Let \(d\) count the individual coordinates strictly between 0 and 1. Freeze all coordinates on cube faces and view the active tours' cost gradients in the \(d\)-dimensional space of remaining coordinates. Here an active tour is one whose cost equals \(F(X)\). If \(d>0\), the origin lies in the interior of the convex hull of the projected gradients. Otherwise a supporting or separating hyperplane gives a nonzero direction in which all active derivatives are nonnegative. Every tour is strictly convex along that direction. Varying an edge with a nonzero change in its edge vector makes the term \(\|a-b\|^3\) strictly convex, and such an edge exists because the tour is connected and a common nonzero translation is excluded by the frozen coordinates. Thus all active costs strictly rise along a sufficiently small positive move. The finitely many inactive costs are strictly above \(F(X)\) and stay above it for sufficiently small moves. This contradicts maximality.

In particular there are at least \(d+1\) different shortest tours, counting each undirected cycle once. At any point \(p\) with free coordinates, project onto those coordinates. The projection of \(p\) is in the interior of the convex hull of the projections of its neighbors from all shortest tours. Indeed, the gradient at \(p\) in a tour with neighbors \(a,b\) is the corresponding projection of

\[
3\bigl(\|p-a\|(p-a)+\|p-b\|(p-b)\bigr).
\]

If the neighbors were all on one side of a hyperplane through the projection of \(p\), moving only \(p\) in the opposite direction would give a nonnegative derivative for every active tour. In particular every vertex of the convex hull of a maximizing configuration is on the cube boundary. If the shortest tour is unique, \(d=0\) and all points are cube corners. The [corner-neighborhood theorem](corner-neighborhood-bound.md) precludes that case for a counterexample.

## Adding a central cluster

The corner-neighborhood theorem also holds if an arbitrary extra set of points lies in the central cube \([9/20,11/20]^3\). The conditions on the corner points are unchanged. In other words, the corner points can occupy any combination of \(1/16\)-neighborhoods, or all four alternating \(1/9\)-neighborhoods. The whole set has a tour of cost strictly below \(B\) whenever the central cluster is nonempty.

Use the theorem to arrange the corner paths consecutively with cost at most \(B\). For the central cluster, the scaling of Gordeev's Theorem 1.9(2) gives a path of cost at most \(120(1/10)^3=3/25\). Write \(u,v\) for its endpoints, which may coincide if the cluster is a singleton. [Gordeev, Theorem 1.9](https://arxiv.org/html/2603.22010#S1)

Suppose the chosen tour has a join \(ab\) between two different corner clusters whose centers differ in at least two coordinates. In all cases \(a,b\) lie within \(1/9\) of their respective corners. We show that replacing \(ab\) by the central path with the joins \(au,vb\) strictly lowers the total cost. To control the change, put

\[
G(a,b)=\|a-u\|^3+\|b-v\|^3-\|a-b\|^3.
\]

This increases as either endpoint moves inward in a coordinate where the corner centers differ, keeping the other coordinates fixed. By reflection it suffices to vary a coordinate \(a_j\) with the corner at 0 and the opposite corner coordinate at 1. Its partial derivative is

\[
3\bigl(\|a-b\|(b_j-a_j)-\|a-u\|(u_j-a_j)\bigr)>0.
\]

Indeed \(b_j-a_j\ge7/9>11/20\ge u_j-a_j\ge0\), and \(\|a-b\|\ge\sqrt2(7/9)>\sqrt3(11/20)\ge\|a-u\|\). The same inequalities hold after interchanging endpoints or reflecting a coordinate. Consequently \(G\) is at most its value with the displacements in the differing coordinates set to \(1/9\). At those endpoint positions the squared lengths of the two new joins are each at most

\[
2(11/20-1/9)^2+(11/20)^2<(5/6)^2.
\]

The old join still costs at least \(2\sqrt2(7/9)^3\). The two new joins and the central path together cost less than \(2(5/6)^3+3/25\), which is less than \(2\sqrt2(7/9)^3\) by \(\sqrt2>7/5\). This proves the claimed total saving, including at the original endpoints.

If the corner tour has only joins along cube edges, the occupied corner neighborhoods have radius \(1/16\). With \(m\le8\) occupied corners the proof of the corner-neighborhood bound gives cost at most \(m+27m/512\). The two central joins, even if charged without subtracting the discarded edge, and the central path cost at most \(6\sqrt3(11/20)^3+3/25\). Together the two upper bounds are less than \(B\). If there is a single corner cluster, join its path directly to the central path at both ends, with the same bound on the new joins and the central path and an internal corner cost at most \(120(1/16)^3\). A set wholly within the central cluster has cost at most \(3/25\).

These results rule out the corner and central families for arbitrary size. They leave open whether the constraints on tied shortest tours can force an extremal counterexample into the covered families or lead to another tour construction. The arguments have not received independent review, and priority has not been established.

The [tied-tour analysis](tied-tour-geometry.md) constructs an off-corner strict local maximum below the bound and derives a necessary condition on the opposite-face contacts of any maximizing counterexample.
