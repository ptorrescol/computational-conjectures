# Optional exploration and historical records

These files preserve the computational work surrounding the two small counterexamples. They are supplementary; the note and `../verify.cjs` establish the comparisons without these searches.

`recorded/` holds the saved outputs from the original research session. Search programs write new outputs beside themselves. To avoid overwriting the record, copy the desired program and any required input results into `generated/` before running it. That directory is ignored by Git.

## Programs and matching saved results

| Program | Saved output | Interpretation |
| --- | --- | --- |
| `search-hypergraphs.cjs` | `recorded/hypergraph-results.json` | Small fixed-vertex search using floating point; a discovery aid, not the exact proof |
| `verify-counterexamples.cjs` | `recorded/exact-verification.json` | Earlier independently implemented integer-interval comparison |
| `audit-conjecture.cjs` | `recorded/interpretation-verification.json` | Additional exhaustive checks and an audit of disconnected small competitors |
| `infinite-family-part2.cjs` | `recorded/infinite-family-part2-results.json` | Sample diagnostics n=7..100; the infinite assertion is proved in the note |
| `exact-small-extrema.cjs` | `recorded/exact-small-extrema-results.json`, `recorded/exact-extended-extrema-results.json` | Incidence-type enumeration; `complete=false` means a time-limited partial run, not a certified maximum |
| `bounded-part2-search.cjs` | `recorded/bounded-part2-results.json` | Seeded heuristic: up to three extra vertex slots, eight restarts, 4,000 proposals per restart; no general optimality claim |
| `certify-graph-maxima.cjs` | `recorded/certified-graph-maxima-results.json` | Extra graph-maximizer calculations, dependent on a spectral bound; outside the main counterexample argument |

The raw exploration outputs use zero-based vertex labels. For example, the paw edges 01,02,03,12 correspond to 12,13,14,23 in the note. Scores rounded for display must not be treated as exact comparisons.

The bounded heuristic's literal seed is 20261130. This is a deterministic integer seed, not a claimed calendar date. Timed enumerations may stop at different places on different computers. Saved run times are historical observations, not guaranteed reproduction times.

## Reproduce an inexpensive discovery check

From this folder:

```sh
node -e "require('node:fs').mkdirSync('generated',{recursive:true}); require('node:fs').copyFileSync('search-hypergraphs.cjs','generated/search-hypergraphs.cjs')"
node generated/search-hypergraphs.cjs
```

For `certify-graph-maxima.cjs`, also copy `recorded/bounded-part2-results.json` into the same generated directory. For extended incidence enumeration, pass `--extended`. Read each script's job list and time budgets before running it; larger searches are deliberately not part of CI.

All original computations used local resources, not the university cluster. Historical runtime/package-version details were not fully captured; the new small verifier has the explicit environment described at the repository root.

The mathematical basis of the supplementary graph exclusion bound is Yuan Hong, *A bound on the spectral radius of graphs*, Linear Algebra and its Applications 108 (1988), 135–139, DOI [10.1016/0024-3795(88)90183-8](https://doi.org/10.1016/0024-3795(88)90183-8). The counterexample note does not depend on that theorem. These historical files have not all been rerun or independently reviewed as part of this repository setup; treat them as exploration records.
