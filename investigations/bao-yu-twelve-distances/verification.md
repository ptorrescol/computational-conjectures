# Verification

Run `node verify.cjs` with Node.js 22 or later. It needs no dependencies or downloads.

- **Witness.** The 27-point set is generated from the strip inequalities in the note. The script checks all 351 unordered pairs and confirms that there are exactly two diameter pairs.
- **Diameter six.** The 15 representatives in the 30-degree sector cover every diameter vector with positive squared norm at most 36. Every possible squared-distance set can be enlarged to include the diameter and up to eleven shorter norms, and all 466 resulting cases are checked. Candidate pools contain at most 40 points besides the two endpoints. The exact recursion terminates because each step deletes an endpoint of a conflict edge. This replay is deterministic, uses one process and no seeds, and exhausts its finite domain.
- **Divisibility table.** Recomputed from `ceil(28/N)` and the planar maxima g(0), ..., g(6) = 1, 3, 5, 7, 9, 12, 13. The script also checks that every log header uses the same table.
- **Diameter fourteen.** The logs in `logs/` come from `search.rs`.
  - `run-28-1-133.txt` and `run-28-134-169.txt` ran on a laptop with 8 to 10 threads.
  - `run-28-171-196.txt` ran on 64 cores of a university cluster, using a static Linux build.
  - The verifier checks that all 71 directions with squared norm at most 196 appear with no feasible list, and that no line reports a found set or a skipped pool. It does not rerun the search.
  - The program reproduces the diameter-six result. Without the divisibility filter it finds no 28-point set through diameter nine.
- **16-point family.** Every squared distance of `α + tβ` is a quadratic in `t`. The verifier counts the distinct coefficient triples exactly, giving 12, so the bound holds for every integer `t`.

Compile the note with `tectonic --outdir note note/main.tex`. The output `note/main.pdf` is distributed as [note.pdf](note/note.pdf).
