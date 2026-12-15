# A joint budget for two opposite cube faces

5 December 2026. Cubed Euclidean lengths are used throughout, except for the auxiliary planar squared-cost tours. The construction below handles arbitrary finite sets on two opposite faces with a joint bound of \(7+3\sqrt3\). The target \(8\sqrt2\) is smaller.

## The unrestricted estimate

Choose a planar tour of squared cost at most 4 on each face, by Newman's unit-square theorem. Cut a longest edge of each tour. Write \(a,b\) for the lengths of the cut edges. The remaining cubed path costs are at most \(f(a)\) and \(f(b)\), where \(f(l)=l(4-l^2)\), since every remaining edge on that face has length at most \(l\). A singleton is a zero-length path whose endpoints coincide. If either face is empty, the planar theorem alone gives cubed cost at most \(4\sqrt2\). [Newman's theorem, as stated by Balogh–Clemen–Dumitrescu](https://arxiv.org/html/2310.02839)

The endpoints on each face can be paired to the endpoints on the other face in two ways. For a pair of joins, let \(s_1,s_2\) be their squared projected lengths, and write \(D=4-s_1-s_2\). The chord inequality on \(s\in[0,2]\) gives

\[
(1+s)^{3/2}\le 3\sqrt3-k(2-s),\qquad k=(3\sqrt3-1)/2.
\]

Thus the joins cost at most \(6\sqrt3-kD\). The radial extent of the cut edges gives a lower bound on \(D\), coupling the joining cost with the two path costs.

### Projected pairing

In one coordinate, let \(d,e\) be the absolute displacements of the two cut edges. A pairing of low endpoint with low and high with high gives a squared-gap sum of at most \((1-d)^2+(1-e)^2\). Pairing low with high gives a bound of \(1+(1-d-e)^2\). To see both estimates, fix the two displacements and vary the positions of the two intervals in \([0,1]\). The squared-gap sum is convex in their placements, so it suffices to put each interval against one end of \([0,1]\). The two intervals on opposite ends give the stated bounds. When they are on the same end, the possible sums are \((d-e)^2\) and \(d^2+e^2\), respectively, which are no larger.

The penalty in the squared-gap bound for a misaligned pairing is \(2de\). If the two projected coordinates call for the same pairing, align both. Otherwise misalign the coordinate with the smaller penalty. Write \(d_1,d_2\) and \(e_1,e_2\) for the absolute coordinate displacements of the two cut edges. The resulting bound is

\[
D\ge
2(d_1+d_2+e_1+e_2)-a^2-b^2-2\min(d_1e_1,d_2e_2).
\]

Because all displacements are at most 1, the last penalty is at most \(\min(d_1,d_2)+\min(e_1,e_2)\). It follows that \(D\ge H_a+H_b\), where a cut with sorted coordinate displacements \(x\ge y\) and length \(l=\sqrt{x^2+y^2}\) contributes

\[
H_l=2x+y-l^2.
\]

### Joint cost

For \(l\le1\), \(2x+y\ge2l\) by squaring and using \(x\ge y\ge0\). Hence

\[
f(l)-kH_l\le (4-2k)l+kl^2-l^3\le 3-k.
\]

The last comparison follows by factoring the difference as \((1-l)[3-k+(k-1)l-l^2]\), with the bracket concave and positive at both endpoints of \([0,1]\).

For \(1\le l\le\sqrt2\), one has \(H_l\ge1\). Indeed \(1-x\le y\le x\), and \(y(1-y)\ge x(1-x)\ge(1-x)^2\). It also holds that \(f(l)-3\le H_l-1\). To prove this, for fixed \(l\) the function \(2x+\sqrt{l^2-x^2}\) is concave on \(x\in[l/\sqrt2,1]\), so its minimum is at an endpoint. Check the two resulting values of \(H_l\):

- At \(x=1\), put \(t=\sqrt{l^2-1}\in[0,1]\). Then \(H_l-1=t(1-t)\), and \(f(l)-3=(l-1)(3-l-l^2)\le(l-1)(1-t^2)\le t(1-t)\). The last inequality follows from \(l-1=t^2/(l+1)\) and \(t(1+t)\le l+1\).
- At \(x=l/\sqrt2\), the difference \(f(l)-3-(H_l-1)\) is \(-l^3+l^2+(4-3/\sqrt2)l-2\). Since \(4-3/\sqrt2<19/10\), this is at most the cubic with linear coefficient \(19/10\). That cubic is concave for \(l\ge1\). Its tangent at \(6/5\) equals \(-1/125-(l-6/5)/50\), which is negative for every \(l\ge1\).

With \(k>1\), these facts give \(f(l)-kH_l\le3-k\) also for \(l\ge1\). Summing the two path bounds and the join bound yields

\[
F\le6\sqrt3+2(3-k)=7+3\sqrt3.
\]

The same estimate reaches the conjectured constant in some cases without assumptions on how the projections are placed. For example, if both selected planar tours have longest edge at most \(1/2\), the polynomial in the \(l\le1\) calculation is convex on \([0,1/2]\), so its largest value is \(15/8-3k/4\) at \(1/2\). The resulting total bound is \(9/2+15\sqrt3/4<8\sqrt2\).

## Why the squared-budget-only patch cannot be sharp

Even allowing every possible cut, two arbitrary face tours satisfying the squared budget of 4 need not admit a two-join patch below \(8\sqrt2\). Take a line on each face, one at the lower edge of the projected square and the other at the upper edge. Use six positions along each line. For \(\varepsilon=1/200\), take the cyclic order

\[
0,\ 1,\ \varepsilon,\ 1-\varepsilon,\ 1-2\varepsilon,\ 2\varepsilon,\ 0.
\]

Each face tour has squared cost \(4-14\varepsilon+26\varepsilon^2\le4\), and cubed cost at least \(4-21\varepsilon\), using \((1-u)^3\ge1-3u\) on the four long edges. Removing one edge from each saves at most 2 in total. Every cross-face join has length at least \(\sqrt2\) because the normal separation and the projected separation of the lines are both 1. Thus every such patch costs at least

\[
6-42\varepsilon+4\sqrt2>8\sqrt2.
\]

These are explicit tours on twelve points. They refute the claim that a squared budget of 4 per face alone is enough for the patching strategy. They do not refute the existence of better face tours or the unrestricted two-face bound. The general upper bound remains above the conjectured value. No eight-point search was used.
