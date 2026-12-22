# Nonreal roots for almost all generalized Petersen graphs GP(n,2)

Pandey conjectured that the independence polynomial of the generalized Petersen graph $GP(n,k)$ has only real roots exactly when $k$ is even. Others have already refuted this with single graphs such as $GP(9,2)$ and $GP(7,3)$, and with the isomorphism $GP(7,2)\cong GP(7,3)$. I found the same examples independently and claim no priority for them.

What this investigation adds is that the even case fails almost always at $k=2$. For every sufficiently large $n$, the independence polynomial of $GP(n,2)$ has a nonreal root. So at most finitely many graphs $GP(n,2)$ satisfy the conjecture.

The polynomial is the trace of the $n$-th power of a $6\times6$ matrix. On a short segment near $-0.75+0.06i$ the largest eigenvalue changes from one branch to another. The Beraha–Kahane–Weiss theorem then forces roots to gather around a point of that segment, away from the real line. The proof does not give an explicit bound on $n$.

[Proof note](note/petersen-independence-roots.pdf) · [LaTeX source](note/petersen-independence-roots.tex) · [Original statement](source.md) · [Related work](literature.md) · [Verification](verification.md)

Run `node verify.cjs` for the exact certificate. Independent review and priority confirmation are pending.
