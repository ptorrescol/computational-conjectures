# Two upper diagonal corners and an arbitrary lower face

8 December 2026. **Theorem.** Suppose the upper face of the unit cube contains exactly two input points, at opposite corners, and all other input points lie anywhere on the lower face. There is a cyclic tour of cubed Euclidean cost at most \(8\sqrt2\). For distinct points, equality occurs exactly when the lower set consists of the two opposite corners on the other projected diagonal.

## Reduce the problem to two lower endpoints

Write \(A=(0,0), B=(1,1)\) for the upper points' projections. With at least two lower points, take a lower tour of squared cost at most 4, by [Newman's unit-square theorem, stated by Balogh, Clemen and Dumitrescu](https://arxiv.org/html/2310.02839#S1). Cut a longest edge, with endpoints \(p,q\) and length \(l\). Every surviving edge has length at most \(l\), so the remaining cubed cost is at most \(f(l)=l(4-l^2)\). For a singleton use \(p=q\) and zero remaining cost. With no lower points, the two-edge upper tour costs \(4\sqrt2\).

Write \(h_C(p)=(1+|p-C|^2)^{3/2}\), and let

\[
J=\min\{h_A(p)+h_B(q), h_B(p)+h_A(q)\},\qquad
g(p)=(h_A(p)+h_B(p))/2 .
\]

Both matchings join the lower path to the upper edge to give a cycle. The upper edge costs \(2\sqrt2\). It suffices to show \(f(l)+J\le6\sqrt2\). We will use \(J\le g(p)+g(q)\), the average of the two matching costs, and \(f(l)\le16/(3\sqrt3)<77/25\), obtained by differentiating on \([0,\sqrt2]\).

## Bounds in the four quarters

Divide the square at both coordinate midlines. Call the quarters touching \(A,B\) the main quarters, and the other two the off-diagonal quarters. In each quarter let \(a,b\in[0,1/2]\) be the inward coordinate distances from its outer corner. Boundaries may be assigned either way. The following table gives upper bounds on \(g\). Symmetry allows either main or either off-diagonal corner and permits exchanging \(a,b\).

| Quarter | Whole quarter | When \(\max(a,b)\ge1/4\) |
|---|---:|---:|
| Main | \(<31/10\) | \(<11/4\) |
| Off-diagonal | \(\le2\sqrt2\) | \(<5/2\) |

Here are details for checking the constants. The function \(g\) is convex, hence bounded by its largest vertex value on every rectangle. For the last column take \((a,b)\in[1/4,1/2]\times[0,1/2]\) and its transpose. In table order (main row first, from left to right, then off-diagonal row), the four maxima are

\[
 (1+3\sqrt3)/2,\quad
 (17\sqrt{17}+41\sqrt{41})/128,\quad
 2\sqrt2,\quad (33\sqrt{33}+125)/128 .
\]

They follow by evaluating the four rectangle vertices in each case: for projected coordinates \((i/4,j/4)\), the expression to evaluate is \([s\sqrt s+t\sqrt t]/128\), where \(s=16+i^2+j^2\) and \(t=16+(4-i)^2+(4-j)^2\).

**Different quarters with at least one main quarter.** Match a main-quarter endpoint to its own upper corner. In opposite main quarters both joins cost at most \((3/2)^{3/2}\). If the other endpoint is in an off-diagonal quarter, its squared projected distance to the remaining upper corner is at most \(1+1/4\), so that join costs at most \(27/8\). In both cases the sum with \(f\) is at most \(77/25+(3/2)^{3/2}+27/8<6\sqrt2\).

**Same quarter.** Here \(l\le1/\sqrt2\), so \(f(l)\le7/(2\sqrt2)<5/2\) by monotonicity on this interval. In an off-diagonal quarter the total is at most \(5/2+4\sqrt2<6\sqrt2\). In a main quarter, if \(l\le1/2\), use \(f\le2\) and \(J<62/10\). Otherwise at least one endpoint has \(\max(a,b)\ge1/4\), since two points in the corner square of side \(1/4\) are at distance at most \(\sqrt2/4\). Then \(f+J<5/2+31/10+11/4<6\sqrt2\).

**Opposite off-diagonal quarters.** If one endpoint has \(\max(a,b)\ge1/4\), the table gives \(f+J<77/25+5/2+2\sqrt2<6\sqrt2\). This leaves only the two corner squares of side \(1/4\) around the ends of the other diagonal.

## Near the alternating corners

For an endpoint in either remaining corner square,

\[
g(p)\le2\sqrt2-\sqrt2(a+b).
\]

Indeed \(g+\sqrt2(a+b)\) is convex. At \((0,0)\) the inequality is equality. At \((1/4,0)\) and its transpose it reduces to \((33\sqrt{33}+125)/128<7\sqrt2/4\) (use \(\sqrt{33}<23/4\), \(\sqrt2>141/100\)). At \((1/4,1/4)\) it is \((13/8)^{3/2}<3\sqrt2/2\), verified by squaring. Convex interpolation makes the bound strict everywhere except the outer corner.

Let \(S\) sum all four inward displacements at \(p,q\). The two absolute coordinate differences are \(1-u,1-v\), where \(u+v=S\). Thus \(2-l^2=2S-u^2-v^2\le2S\). The function \(t\mapsto\sqrt t(4-t)\) is concave, and its tangent at \(t=2\) gives

\[
f(l)\le2\sqrt2+(2-l^2)/\sqrt2\le2\sqrt2+\sqrt2 S .
\]

The two joins together cost at most \(4\sqrt2-\sqrt2 S\). Adding proves the endpoint inequality, strictly unless both endpoints are exactly the other two corners.

In that last case equality in the full tour bound also requires that every remaining lower edge have length \(\sqrt2\), since each was bounded using \(d^3\le l d^2\). A lower corner has only one lower point at this distance, its opposite corner. A path through distinct points can therefore attain equality only for the two-point lower set. Conversely, with precisely those two lower points, the four cube points are the alternating tetrahedron and every cyclic order costs \(8\sqrt2\).

## Arithmetic cross-check

An additional standard-library Python check, `verify-diagonal-pair.py`, bisects the four scalar endpoint coordinates. It certifies 72 closed boxes by strict rational comparisons and leaves two boxes of side \(1/8\) to the corner argument above. All splits cover both children. This check is optional; the quarter proof covers the complete domain by hand. The two endpoints describe a cut of a tour on an arbitrary number of lower points.
