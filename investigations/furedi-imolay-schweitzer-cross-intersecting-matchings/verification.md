# Verification

The [note](note/note.pdf) proves the sharp upper bound and uniqueness using counts of relative orders and the parity classes of the six permutations of three elements. The four affine-plane parallel classes supply the lower bound. [Prior construction](literature.md).

Run `node verify.cjs` here with Node.js 22 or newer. The verifier checks the twelve triples from [examples.json](examples.json), all class and cross-class intersections, and their exact weight of 24. It enumerates the 1,680 equally likely color words encoding relative orders of three triples and finds 384 words with a separated pair, giving `8/35`. It also checks all 15 pairs of permutation transversals against the parity criterion. Independent mathematical review is pending.

To compile the note with Tectonic, run `tectonic -X compile note/main.tex` and rename the resulting `note/main.pdf` to `note/note.pdf`.
