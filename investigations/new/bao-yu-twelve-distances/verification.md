# Verification

Run `node verify.cjs` with Node.js 22 or later. No dependencies or input downloads are needed. The witness is generated from the strip inequalities in the note, checked on all 351 unordered pairs and verified to have exactly two diameter pairs.

For the upper bound, the 15 representatives in the 30-degree sector cover every diameter vector in the unit triangular lattice with positive squared norm at most 36. Every possible squared-distance set can be enlarged to include the diameter and up to eleven shorter norms. All 466 resulting cases are checked. Candidate pools contain at most 40 points besides the two endpoints. The exact recursion terminates by deleting an endpoint of a conflict edge at each step. A separate local check with greedy coloring gave the same upper bound. The replay is deterministic, uses one local process and no seeds, and exhausts this finite domain without a timeout.

Compile the note with `tectonic --outdir note note/main.tex`. The output `note/main.pdf` is distributed as [note.pdf](note/note.pdf).
