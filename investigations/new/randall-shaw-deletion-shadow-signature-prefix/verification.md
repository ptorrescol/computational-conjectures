# Verification

Run `node verify.cjs` to reproduce the direct counts and finite optima. The length-four lower bound examines exactly 17,383,860 possible shadows of size 15 and finds that each supports at most 31 parents. This also excludes smaller shadows by padding them to size 15. For lengths one through three, the same method checks all shadow sizes and then every signature prefix. The length-five run examines all 8,082 size-57 unions of signature classes, finds a minimum of 30, and makes no claim about the unrestricted optimum. No randomness is used.

Compile with `tectonic note/deletion-shadow-counterexamples.tex`.
