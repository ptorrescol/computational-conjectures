# Gao (2026), Conjecture 5.1(2)

**Finding:** two explicit connected uniform hypergraphs contradict the proposed description of maximizers of the sum of the Randić and reciprocal Randić indices. A short argument gives infinitely many further failures for ordinary graphs.

This is specifically **Conjecture 5.1, part (2)**, not a conjecture numbered 5.2. The file identifier is `gao-2026-conjecture-5-1-2`.

## Current verification status

Updated 30 November 2026.

**Correctness — Exact arguments and computational checks documented.** The two counterexamples have explicit hypothesis checks and exact comparisons; the infinite family has an analytical proof with executable algebraic checks. The verifier and all five tests passed on 30 November. Independent mathematical review is pending. See the [correctness assessment](verification.md).

**Originality — To our knowledge, these results provide the first refutation of Conjecture 5.1(2).** The searches recorded on 29 November found no earlier resolution. Prior work may have been missed; the [originality record](literature.md) documents the search coverage and limitations.

## The claim

For a connected k-uniform hypergraph with m edges, the objective is the sum, over edges, of the square root of the product of incident vertex degrees plus its reciprocal. When C(n,k) < m < C(n+1,k), the conjecture proposes a maximizer on n+1 vertices with all degrees differing by at most one. Definitions and the exact source are in [source.md](source.md).

## Findings

| Parameters | Example | Comparison |
| --- | --- | --- |
| k=2, m=4 | Triangle with one pendant edge | 10.524877… > 10 for the required four-cycle |
| k=3, m=5 | Edges 123, 124, 125, 134, 234 | 30.728414… > 26.943012… for every proposed 3-regular candidate |
| k=2, m=C(n,2)+1, n≥7 | Complete graph K_n with one new pendant vertex | An exact inequality beats every graph with the proposed degrees for each n≥7 |

Read the illustrated [two-page note](note/note.pdf), or edit its [LaTeX source](note/main.tex). Examples use vertex labels starting at **1**, matching the note. Some historical search files use labels starting at **0**; each file is internally consistent.

## Reproduce the main checks

From this folder:

```sh
node verify.cjs
```

Or run `npm run verify` from the project root. Only Node.js 22+ is needed; there are no packages to install. The checker:

1. Reconstructs degrees and verifies distinct edges, uniformity, vertex coverage, and connectedness.
2. Enumerates every graph/hypergraph on the conjectured vertex set for the two small parameter pairs, selecting every candidate satisfying the degree condition.
3. Uses conservative integer square-root bounds at scale 10^18 to prove the examples exceed every selected candidate. Floating-point values are display only.
4. Checks the rational inequalities in the note and the infinite-family polynomial identity exactly as integer polynomials. It also checks example family members for n=7 through 100. The infinite conclusion follows from the analytical argument, not these samples.

Expected outcomes: three labelled balanced graph candidates, twelve labelled balanced 3-uniform candidates, two strict separations, and a passing family identity. Verification does not claim global optimality of the examples.

## Publication and correspondence

- Public research note on GitHub; no journal submission or Zenodo DOI.
- Email sent to Dr Gao, as reported by Pablo; no reply reported.

The optional [exploration](exploration/) folder preserves the larger searches and recorded results. Those scripts are not needed to check the counterexamples and do not run automatically. The note is public-facing and separate from the correspondence note prepared for Dr Gao.

## Compile the note

Upload `note/main.tex` to Overleaf and select pdfLaTeX, or run `pdflatex main.tex` twice inside `note/`. Alternatively use `tectonic main.tex`. The two diagrams are editable TikZ drawings; no image downloads or custom fonts are required.

Source: W. Gao, *On the Sum of the Randić Index and the Reciprocal Randić Index of Uniform Hypergraphs*, Discrete Mathematics Letters 17 (2026), 7–14, DOI [10.47443/dml.2025.164](https://doi.org/10.47443/dml.2025.164).
