# Verification

Run `node verify.cjs` with Node.js 22 or later. No dependencies or downloads are needed.

- The fixed replay checks every complete-graph edge for a unique largest coordinate difference, a positive integer margin, and the specified color. It checks the general cyclic formula at dimensions 5, 7, 9 and 21 and the separate optimized dimension-five and dimension-seven placements. The all-odd theorem uses the analytic edge-orbit and inertia arguments in the note.
- The verifier uses integer arithmetic for the signs of the Schur pivots for the four- and five-dimensional upper bounds. The note supplies the reduction to the listed tree types and the packing obstruction.
- For dimension six, fresh leaf additions generate all 551 unlabelled twelve-vertex trees, including 520 of maximum degree at most six. For each root, recursively sort the rooted child encodings, and use the smallest encoding over all roots as the unrooted key. Every nontrivial tree has a leaf, so generation is exhaustive. Exact rational inertia checks all 520 eligible trees. The preliminary threshold `2583/10000` leaves eight types. The threshold `29/100` leaves three. The packing argument rules out an improvement on the surviving degree-five tree, whose Fiedler number is below `292/1000`. A separate branch-partition calculation checked the three surviving types at `29/100`.

The replay is deterministic, uses one local process, and took about 0.3 seconds on the review machine including Node startup. It exhausts the specified tree domain. No randomized placement search or university computation was run.

Compile from the investigation directory with `tectonic --outdir note note/main.tex`. The compiler writes `note/main.pdf`, distributed as [note.pdf](note/note.pdf).
