# An unrestricted two-face bound and a limit of choosing a path in advance

8 December 2026. For every finite set on two opposite faces of the unit cube, the minimum cubed tour cost is strictly below \(117/10\). This improves the [previous two-face estimate](joint-two-face-budget.md) of \(7+3\sqrt3\). The alternating corners give the lower bound \(8\sqrt2\) for the supremum. The exact supremum remains unresolved here.

## Estimate for arbitrary sets on both faces

By [Newman's unit-square theorem](https://arxiv.org/html/2310.02839#S1), choose a tour on each face whose squared cost is at most four. Cut a longest edge of length \(l\). Every surviving edge has length at most \(l\), so the remaining path costs at most \(f(l)=l(4-l^2)\). For a singleton use a zero-length path with coincident endpoints. An empty face needs no joins; the other face alone admits a cubed cost at most \(4\sqrt2\).

Let \(a,b\) and \(p,q\) be the actual projected path endpoints. Write \(h(x,y)=(1+|x-y|^2)^{3/2}\). Joining the paths gives a cycle whose cost is at most

\[
 f(|a-b|)+f(|p-q|)+
 \min\{h(a,p)+h(b,q),h(a,q)+h(b,p)\}.
\]

The accompanying standard-library Python program `verify-two-face-joins.py` proves that this expression is strictly below \(117/10\) for every choice of the four points in the unit square. No assumption on which planar tours Newman supplies is needed.

The checker starts with the entire domain of the four projected endpoints. For each of their two coordinates, the least possible absolute difference between intervals \([a,b],[c,d]\) is \(\max(0,a-d,c-b)\) and the largest is \(\max(b-c,d-a)\). Squaring and summing gives lower and upper bounds on squared distance. To bound \(f\), the function \(t\mapsto\sqrt t(4-t)\) increases up to \(t=4/3\) and then decreases. When the interval straddles the maximum the program uses \(16/(3\sqrt3)<77/25\). For each cross-face join it uses the upper squared distance and adds one for the separation between planes. The cheaper of the two pairing upper bounds is still an upper bound on the cheaper pairing.

All tests use integers. Coordinates are in units of \(1/128\); integer square roots rounded upward bound the radicals, at additional scale \(2^{20}\). The program accepts a box only when its upper bound is strictly below the target, otherwise bisecting it into two closed boxes. The two children cover the parent. Replay produced 18,012 strict terminal boxes with maximum depth 44 and no unresolved box. The finite cover gives a uniform upper bound strictly below \(117/10\). The comparison constant was chosen for simplicity; its optimality is not asserted.

## Can choosing one face path in advance pay for its extra cost?

Consider the strengthened strategy of choosing any upper Hamiltonian path from the upper set alone, using its **actual** cost, and then demanding a bound against every possible lower cut summarized by its endpoints and \(f(l)\). The four square corners as upper points rule out that strategy for every choice of upper path.

* If the upper endpoints are adjacent, its path costs at least 3. Place the lower cut along the opposite parallel side. Its length is 1, so its path allowance is 3. The cheaper joins cost \(4\sqrt2\) together. The resulting estimate is at least \(6+4\sqrt2>8\sqrt2\).
* If the upper endpoints are diagonally opposite, the upper path costs exactly \(2+2\sqrt2\). Put the lower cut on the other diagonal. Its allowance is \(2\sqrt2\) and the joins cost \(4\sqrt2\), giving \(2+8\sqrt2\).

The lower cut in this argument is chosen *after* the upper path. The example refutes the proposed uniform path guarantee with this allowance. It gives no lower bound of this size on an actual shortest two-face tour. For example, when the lower set consists of the two ends of a unit side, its actual remaining path costs 1 while the bound used above charges 3.

Choosing both paths in response to both full sets could still recover the missing amount. The bound from one longest cut per face cannot do so from the four endpoint positions and the two scalar allowances alone: the opposing parallel unit cuts already give \(6+4\sqrt2\) in that expression. The focused attempt ends with the general estimate above, without additional restricted families. Independent review and confirmation of priority remain pending.
