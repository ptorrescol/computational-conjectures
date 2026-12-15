# Verification

The [analytic note](note/note.pdf) proves the infinite family by the kernel argument and derives the compound construction by expanding the OR of the block-difference indicators. The general upper bound for five and six factors comes from [Theorem 4 of the source](https://doi.org/10.37236/14969).

Run `node verify.cjs` in this directory with Node.js 22 or newer. It reads the five lists from [examples.json](examples.json), constructs the proper subspaces under bitwise XOR, and checks all 15 proper kernels. It separately builds labelled sets and checks every unordered pair by actual set intersection in the following instances.

| Ground set size | Set size | Factors | Vertices | Pairs |
| ---: | ---: | ---: | ---: | ---: |
| 16 | 4 | 5 | 64 | 2,016 |
| 10 | 5 | 11 | 16 | 120 |
| 16 | 8 | 35 | 64 | 2,016 |

The finite checks support the certificate and the set construction. The general lower bound follows from the proof for arbitrary binary dimension. Independent mathematical review is pending.

To compile the note with Tectonic, run `tectonic -X compile note/main.tex` and rename the resulting `note/main.pdf` to `note/note.pdf`.
