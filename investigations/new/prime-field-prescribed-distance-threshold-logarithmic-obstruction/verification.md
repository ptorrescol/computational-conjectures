# Verification

The [note](note/prime-field-prescribed-distance.pdf) gives the analytic construction. Run `node verify.cjs` to check two fixed binary grids, one for $x^2+y^2$ at $p=65537$ and one for the split form $x^2-2y^2$ at $p=127$. The checker enumerates all nonnegative coordinate-difference magnitudes, which covers both signs because the forms are diagonal. The proof covers sufficiently large primes and does not rely on these two examples.

Compile with `tectonic note/prime-field-prescribed-distance.tex`.
