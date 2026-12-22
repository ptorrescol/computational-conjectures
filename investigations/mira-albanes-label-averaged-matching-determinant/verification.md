# Verification

The [note](note/averaged-matching-determinant.pdf) proves all statements for every finite simple graph. The only result taken from the source is its Theorem 6.3, the cycle expansion of the average, and it is used only for the comparison of largest roots. The real-rootedness proof does not need it, and the section on the maximum degree derives it again.

`node verify.cjs` needs Node 22 or later and no packages. Using integer arithmetic and Sturm sequences, it checks all 1,098 labelled graphs on two to five vertices, together with the six-cycle, the prism, $K_{3,3}$ and $K_6$:

- the average over all labellings equals the cycle expansion;
- the average has only real roots;
- for connected graphs with an even cycle, a rational number separates the largest root of the matching polynomial from the larger one of the average;
- for connected graphs without even cycles, the two polynomials agree;
- for maximum degree at least two, no root lies above a rational number just below $\frac2\pi(\sqrt{\Delta-1}+1)^2$.

A separate floating-point run on 724 random connected graphs with three to eight vertices also agreed with the comparison and with the strict drop of the largest root when a vertex is deleted. A second run on 1,431 random graphs with four to nine vertices stayed below the sharper bound $\min_s(\frac{\Delta-1}s+\tan s)$, with largest ratio 0.842. These checks support the proof and do not replace it.

Compile the note with `tectonic note/averaged-matching-determinant.tex`.
