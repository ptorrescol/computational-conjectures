# Two arbitrary points opposite an unrestricted cube face

8 December 2026. **Theorem.** Let two distinct points lie anywhere on the upper face of the unit cube and any finite number of distinct points lie on the lower face. There is a cyclic tour of cubed Euclidean cost at most \(8\sqrt2\) using the edge between the upper points. Equality for the minimum tour cost occurs precisely for the four alternating cube corners, up to cube symmetry.

Write \(A,B\in[0,1]^2\) for the upper projections and \(d=|A-B|\). With an empty lower face the two-edge cycle costs \(2d^3\le4\sqrt2\). Otherwise the proof uses two previously established estimates, each of which constructs a cycle containing the upper edge.

## Upper distance at most 5/4

Let \(x\ge y\) denote the sorted absolute coordinate differences between \(A,B\), let \(H=2x+y-d^2\), and set \(k=(3\sqrt3-1)/2\). The [path-and-join estimate](adjacent-and-opposite-endpoints.md) gives a cycle through the upper edge of cost at most

\[
(9\sqrt3+7)/2+d^3-kH.
\]

It follows by cutting a longest edge of a lower tour of squared cost at most four, then choosing the cheaper pairing with the upper endpoints. See the [joint-cost inequalities](joint-two-face-budget.md) and [Newman's square theorem](https://arxiv.org/html/2310.02839#S1). With just one lower point the lower path has zero length and its two endpoints coincide.

For \(d\le1\), we have \(2x+y\ge2d\) by squaring, since \(y(4x-3y)\ge0\). Thus \(H\ge2d-d^2\ge d^3\). For \(1\le d\le5/4\), we have \(1-x\le y\le x\), because \(x+y\ge d\ge1\). Concavity of \(y(1-y)\) gives \(y(1-y)\ge x(1-x)\ge(1-x)^2\). Hence \(H=1-(1-x)^2+y(1-y)\ge1\). In this range \(d^3\le125/64<2<k\). Both ranges give \(d^3\le kH\), so the total cost is at most \((9\sqrt3+7)/2<8\sqrt2\). For example, the last strict inequality follows from \(\sqrt3<1733/1000\) and \(\sqrt2>1414/1000\).

## Upper distance at least 5/4

Reflect either coordinate in both faces as needed so that \(A_i\le B_i\) for both coordinates. Write \(s_i=B_i-A_i\). Because the other coordinate gap is at most one,

\[
s_i\ge\sqrt{d^2-1}\ge3/4.
\]

Decrease coordinates of \(A\) to zero and increase coordinates of \(B\) to one, one coordinate at a time. Both coordinate gaps and \(d\) are nondecreasing. Fix *any* ordering of the lower path, with projected endpoints \(p,q\) assigned to \(A,B\) respectively. The varying part of its cycle cost is

\[
E=d^3+(1+|A-p|^2)^{3/2}+(1+|B-q|^2)^{3/2}.
\]

Per unit outward motion of either endpoint in coordinate \(i\), the upper edge contributes derivative \(3ds_i\ge45/16\). When moving \(A_i\) down, its join can become cheaper only if \(p_i<A_i\). Its adverse horizontal difference is at most \(A_i\le1-s_i\). When moving \(B_i\) up, the corresponding adverse difference is at most \(1-B_i\le1-s_i\). The join has length at most \(\sqrt3\), so the magnitude of any adverse derivative is at most \(3\sqrt3(1-s_i)\le3\sqrt3/4\). The other join is fixed. Thus every nonzero outward move strictly increases the cost of this fixed cycle.

At the end the upper points are opposite corners. Take the cycle constructed by the [diagonal-pair theorem](diagonal-pair-proof.md) there, and carry its exact ordering back to the original points. Its cost starts at most \(8\sqrt2\) and strictly decreases if either upper point moves. This comparison uses exactly one chosen ordering throughout and requires no differentiability of the minimum over tours.

The short-distance range is strict, and the long-distance range is strict whenever the upper pair is not already at opposite corners. For opposite corners the diagonal-pair theorem gives strictness unless the lower set consists precisely of the other diagonal's corners. In that case all six pairwise distances are \(\sqrt2\), so every tour costs \(8\sqrt2\).

## Consequence for more upper points

The constructive upper-edge conclusion also covers any collinear upper set with at least two points. Use its two extreme points as the upper pair, then replace their edge by the other upper points in order along the segment. The gaps sum to \(d\), so their cubes sum to at most \(d^3\), strictly less if a distinct intermediate point is present. More generally the same substitution works whenever the upper set has a path between two of its points of cubed cost at most the cube of their separation. One example is an upper set contained in a right triangle in the face with both hypotenuse endpoints present: [Newman's anchored path lemma](https://arxiv.org/html/2310.02839#S6) gives squared cost at most the squared hypotenuse, and every edge is at most the hypotenuse in length.

This is an analytic proof. The unrestricted two-face question remains open here; arbitrary upper sets need not admit the path substitution above. Independent review and confirmation of priority remain pending.
