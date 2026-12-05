# Bounding opposite-face flow by exchanging tour edges

5 December 2026. A tour costs the sum of its cubed Euclidean edge lengths. This note uses the [balanced-tour flow identity](tied-tour-geometry.md#a-necessary-condition-on-opposite-faces) \(F=J_1+J_2+J_3\) at a maximizing counterexample. There is also a per-tour statement, so the geometric bound itself needs no stationarity hypothesis.

## Exactly two points on a face

Fix a unit-cube face with exactly two points \(a,c\) at distance \(s\), and take their coordinate perpendicular to the face to be zero. In a shortest tour, let the unweighted face flow be the sum of \(x\ell\) over all edges leaving the face, counting both directions. Here \(x\) is the perpendicular coordinate change and \(\ell\) is the edge length. If the opposite face is occupied, the same bound holds for the stationary directional flow by averaging shortest tours.

**Claim.** The face flow is at most \(\max(2\sqrt3,2[4(s^3+2\sqrt2)]^{1/3})\le4\sqrt2\). Equality at \(4\sqrt2\) requires the point set to consist of the four alternating cube corners. The tetrahedron reaches equality on an axis for a shortest tour that crosses between the faces four times.

If the whole point set is on the face, its face flow is zero. If only two edges cross from the face to its complement, their total flow is at most \(2\sqrt3\). Otherwise there are four crossing edges, two in each direction after orienting the tour. In one direction let the two edges be \(ab\) and \(cd\), oriented from the face (reverse the tour when needed). Replacing them by \(ac\) and \(bd\) and reversing the appropriate segment gives another tour. Let \(x,y\) be the perpendicular coordinates of \(b,d\), \(q=|x-y|\), \(D\) the distance between their projections onto the face, and \(\ell,m\) the original edge lengths. The swap gives

\[
\ell^3+m^3\le s^3+(D^2+q^2)^{3/2}.
\]

Hölder's inequality and \(0\le x,y\le1\) give

\[
(x\ell+ym)^3
\le (x^{3/2}+y^{3/2})^2(\ell^3+m^3)
\le (2-q)^2[s^3+(2+q^2)^{3/2}].
\]

The right side decreases strictly on \(q\in[0,1]\). The \(s^3(2-q)^2\) term is nonincreasing, and the other term has negative derivative because \(3q(2-q)<2(2+q^2)\). Setting \(q=0\) gives the bound for one pair. Apply it separately in the two directions.

Equality at \(4\sqrt2\) forces \(s=\sqrt2\), \(q=0\), \(x=y=1\), \(D=\sqrt2\), and \(\ell=m=\sqrt2\) in each pair. The two face points are then opposite corners on their face. On the other face the two points in each pair are also opposite corners. The condition that the crossing lengths equal \(\sqrt2\) selects the complementary diagonal of that face. Thus both pairs use the same four vertices, and the four crossing edges form a cycle through them. A Hamiltonian cycle containing these four edges can contain no more vertices.

There is a corresponding qualitative stability statement. For every \(\varepsilon>0\), sufficiently near-saturated flow on a two-point face forces four points within \(\varepsilon\) of an alternating-corner tetrahedron, uniformly in the size of the full set. For balanced flow, some tour has face flow at least the average. Along any sequence of such tours approaching equality, the crossing count is eventually four and each outgoing pair approaches its pairwise upper bound. A subsequence of the four endpoints of one pair converges in the cube. The inequalities above persist in the limit and force the four distinct alternating corners. This establishes the four-point localization. The argument gives no bound on the positions of the other points.

## Two close points on one face

If there are exactly two points on the face and \(s\le1/16\), the face flow is at most \(13/3\), an improvement on the first bound. Continue with the same pair of crossings. Set \(S=x+y\), \(h_+=\max(h,0)\), and \(\gamma=2^{4/3}\). The sum of the two lateral displacements is at least \((D-s)_+\) by the triangle inequality. Hence

\[
\ell^2+m^2\ge \frac{S^2+q^2+(D-s)_+^2}{2}.
\]

On the other hand, \(\ell^3+m^3\ge 2^{-1/2}(\ell^2+m^2)^{3/2}\), and \((s^3+(D^2+q^2)^{3/2})^{2/3}\le s^2+D^2+q^2\). Combining these inequalities with the swap inequality yields

\[
S^2
\le\gamma s^2+\gamma D^2-(D-s)_+^2+(\gamma-1)q^2
\le\gamma s^2+2(\gamma-1)+2\sqrt2\,s+(\gamma-1)q^2.
\]

For \(q\le1/4\) this gives \(S<11/6\) using \(\gamma<253/100\) and \(\sqrt2<10/7\). The cubed-length sum from the swap is less than \(3\), since \(s^3+(33/16)^{3/2}<3\). Thus Hölder gives \((x\ell+ym)^3<3(11/6)^2<(13/6)^3\). For \(q\ge1/4\), the decreasing bound from the first section gives \((x\ell+ym)^3\le(7/4)^2[s^3+(33/16)^{3/2}]<3(7/4)^2<(13/6)^3\). Sum the two pair bounds, or use \(2\sqrt3<13/3\) when the tour has only two crossings.

This rules out a maximizing counterexample with a face having exactly two contacts within distance \(1/16\) if each of the other two axes has a singly occupied face. In that case the three directional bounds give \(F\le13/3+4\sqrt3<8\sqrt2\). Faces with three or more points can have more crossing pairs. The flows also need to be controlled jointly. For example, a single tetrahedral tour has directional flows \(4\sqrt2,2\sqrt2,2\sqrt2\) up to permutation, so each axis individually can carry half the full budget.

The [combined-flow argument](combined-flow-bound.md) gives a joint bound for configurations with few points supplying flow and identifies what remains unbounded when one directional flow is nearly saturated.

## Priority check

The \(8\sqrt2\) tetrahedral lower bound is in Balogh–Clemen–Dumitrescu, Theorem 1.3(i) and §2.1; their Conjecture 5.5 proposes the exact universal value. Their Theorem 6.7 gives larger fixed-size upper bounds. Gordeev repeats the conjecture, gives higher-dimensional asymptotic results and a nonsharp universal bound, and uses exchanges on tours minimizing the *squared* edge sum to prove packing bounds in §4. The November 2026 problem list explicitly asks the sharp three-dimensional question. [Balogh–Clemen–Dumitrescu](https://arxiv.org/html/2310.02839) · [Gordeev, §4](https://arxiv.org/html/2603.22010#S4) · [Question 4.1](https://arxiv.org/html/2611.03403#S4)

The two-edge exchange is classical in TSP, and the constant-flow and energy identities are standard for electrical networks. In our application the conductances come from lengths times edge weights in an average of tied cubed-cost shortest tours. The convex-hull argument for active gradients also uses a standard max–min optimality principle. [Croes](https://doi.org/10.1287/opre.6.6.791) · [Doyle and Snell](https://arxiv.org/abs/math/0001057) · [Scholtes, max–min optimality conditions](https://www3.eng.cam.ac.uk/~ss248/publications/scholtes_2002.pdf)

Targeted searches by author, conjecture aliases, exact constant, point counts, corner clusters, stationarity, opposite faces, and edge flow located no earlier statement of the arbitrary-size corner or central-cluster bounds, the balanced-tour face-contact restriction, or the two-contact flux bound proved here. The nine-point strict local maximum was also not located in the checked cube-tour sources. No earlier matching sharp upper bound for arbitrary four-, five-, six-, or seven-point sets was located in those sources. The linked Sofia, Granada, Eurocomb and PGMO slides and Eurocomb proceedings entry could not be inspected. This check is provisional, and the elementary example and standard tools alone provide no basis for a priority claim. [Gordeev's talks](https://alexey-gordeev.github.io/#talks)
