# Verification

Run `node verify.cjs`. The [note](note/restricted-cross-polytope-sections.pdf) gives the analytic reduction and exact formula. The checker uses integer polynomial arithmetic in $y=v-1$, comparing support sizes 3 through 34. For sizes 3 through 5 it certifies strict inferiority to the support-two value. For sizes 6 through 34 it certifies the strict maximum at $v=1$ and increasing balanced values under enlargement of the support. No sampling or university computation is involved.

Compile with `tectonic note/restricted-cross-polytope-sections.tex`.
