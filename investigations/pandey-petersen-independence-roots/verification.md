# Verification

The [note](note/petersen-independence-roots.pdf) reduces the theorem to one finite statement about the eigenvalues of a $6\times6$ matrix on the segment from $-\frac34+0.04i$ to $-\frac34+0.09i$. `node verify.cjs` proves that statement with integer arithmetic and tracked rounding errors. It needs Node 22 or later, no packages, and about a second.

The program

- computes the characteristic polynomial from exact traces;
- compares the traces with a direct deletion computation for $5\le n\le 11$;
- splits the segment into 200 pieces and encloses the five nonzero eigenvalues in disjoint discs on each piece;
- checks that the discs of neighbouring pieces match in only one way, so each eigenvalue can be followed along the segment;
- checks that the eigenvalue of largest modulus is a different one at the two ends, and that all five moduli differ at the start.

Floating-point numbers are used only to propose disc centres.

Not covered: an explicit threshold for $n$, and even $k\ge4$. Separate exact root counts found nonreal roots of $GP(n,2)$ for every $9\le n\le26$ except $n=12$ and $n=13$. That run is not part of the program here.

Compile the note with `tectonic note/petersen-independence-roots.tex`.
