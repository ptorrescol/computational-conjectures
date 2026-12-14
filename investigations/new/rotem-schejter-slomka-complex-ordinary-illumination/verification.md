# Verification

The [note](note/schejter-product-illumination.pdf) gives the arc proof and the counting lower bound for pair differences. Run `node verify.cjs` to enumerate every vertical endpoint and one midpoint between each consecutive pair. The checker uses doubled integer angle units and strict tests for the active open semicircles. The largest horizontal gap anywhere is 108 degrees, below the required 120 degrees.

Compile with `tectonic note/schejter-product-illumination.tex`.
