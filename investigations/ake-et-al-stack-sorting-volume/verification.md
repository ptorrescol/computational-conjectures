# Verification

Run `node verify.cjs` with Node.js 22 or later. No dependencies or input downloads are needed.

The verifier uses the source's push/pop definition to compute the orbits. It checks the source's length-five example and the reversal for lengths 2 through 40. It checks 165 fixed repeated-block cases with block lengths 2 through 12, one through five copies, and zero through two padding entries. It computes the Gram entries as integers, verifies orthogonality and compares the Gram determinant with the square of the factorial times the predicted squared volume.

The analytic proof in the [note](note/main.tex) establishes the all-order statements. The finite checks are deterministic, run in one local process and require no seeds. No exhaustive permutation search or university computation ran.

Compile from the investigation directory with `tectonic --outdir note note/main.tex`. The output `note/main.pdf` is distributed as [note.pdf](note/note.pdf).
