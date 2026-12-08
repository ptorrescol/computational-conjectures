# Cubed tour lengths in the unit cube

I investigated the three-dimensional case of the revised Bollobás–Meir conjecture. Given a finite set of points in the unit cube, does some cyclic ordering have sum of cubed Euclidean edge lengths at most **8√2**? Balogh, Clemen and Dumitrescu proposed this value in Conjecture 5.5. Alexey Gordeev restated the exact question as Question 4.1 of the Sofia problem list. [Original conjecture](https://arxiv.org/html/2310.02839#S5) · [Gordeev's question](https://arxiv.org/html/2611.03403#S4)

[Research note (PDF)](note/note.pdf) · [LaTeX source](note/main.tex) · [Statement and conventions](source.md) · [Verification](verification.md) · [Literature](literature.md)

## What I found

For **five, six and seven distinct points**, I obtain exact computer-assisted upper bounds. Every such set has a tour strictly below 8√2. Moving extra points toward one vertex of the alternating-corner tetrahedron shows that the supremum is 8√2 at each of these sizes. The certificate checks cover the continuous coordinate domain by convexity and exact arithmetic.

| Size | Result | Supporting argument |
| --- | --- | --- |
| 2 and 3 | Supremum 6√3 | [Diameter and squared-distance arguments](exploration/arguments/small-case-comparison.md) |
| 4 | Maximum 8√2 at the alternating corners | [Comparison and 30-box verifier](exploration/arguments/small-case-comparison.md) |
| 5 | Supremum 8√2, approached by distinct sets | [Proof](exploration/arguments/five-point-proof.md) · [Walkthrough](exploration/arguments/proof-walkthrough.md) |
| 6 | Supremum 8√2, approached by distinct sets | [Proof and replay](exploration/arguments/six-point-proof.md) |
| 7 | Supremum 8√2, approached by distinct sets | [Proof and replay](exploration/arguments/seven-point-proof.md) · [First pass](exploration/arguments/seven-point-results.md) |
| 8 and unrestricted size | Open in this investigation | [Verification records](verification.md) · Geometric results below |

The five-point check certifies 792 boxes. The six-point run certifies 19,563 leaves. The seven-point proof combines 268,135 certificates from the first run, 21,833 continuation certificates and 73 boxes covered by an analytic argument. See [verification](verification.md) for all processed-box and evaluation counts, replay commands and the distinction between the bounded sample and the proof.

Independent mathematical review and confirmation of priority remain pending. The tetrahedral lower bound is due to Balogh, Clemen and Dumitrescu. [Literature and priority status](literature.md)

## Progress for arbitrary numbers of points

| Approach | What it establishes |
| --- | --- |
| [Corner clusters](exploration/arguments/corner-neighborhood-bound.md) | The sharp bound holds within coordinate distance 1/16 of any cube corners, and within 1/9 of four occupied alternating corners. Includes a geometric insertion criterion. |
| [Central cluster and extremal reduction](exploration/arguments/geometric-reduction.md) | A cluster in the central cube can be added to the corner construction. A maximizing counterexample needs tied shortest tours if any coordinates are free. |
| [Tied-tour geometry](exploration/arguments/tied-tour-geometry.md) | A strict local maximum away from the corners shows why ties alone cannot localize a maximizer. Balanced tours impose a condition on contacts with opposite faces. |
| [Opposite-face flow](exploration/arguments/opposite-face-flow.md) and [combined-flow bound](exploration/arguments/combined-flow-bound.md) | Two-edge exchanges give a sharp directional bound on a two-point face. A boundary budget controls the sum of the three flows for some sets of contacts. |
| [Normal sections and thin sets](exploration/arguments/normal-sections-and-thin-sets.md) | A geometric refinement of the flow bound, plus direct bounds in triangles and near line segments. |
| [Cube edges and inward reach](exploration/arguments/inward-reach-and-cube-edges.md) | A construction covers points on the cube edges with corners represented. Explicit balanced shortest tours show why unweighted inward reach cannot give a uniform bound. |
| [Planar sections and thin slabs](exploration/arguments/plane-sections-and-free-endpoints.md) | The sharp coplanar bound is 6√3. The 8√2 bound also holds within distance 1/32768 of a plane. |
| [Two opposite faces](exploration/arguments/unrestricted-two-face-estimate.md) | The unrestricted cubed tour cost is below 11.7 by an exact certificate. The sharp value 8√2 remains open. |
| [Two points opposite an arbitrary face](exploration/arguments/arbitrary-upper-pair.md) | A hand proof gives the sharp bound 8√2, with equality only at the alternating corners. It extends to collinear sets on one face. The [diagonal-corner proof](exploration/arguments/diagonal-pair-proof.md) is a step in the argument. |
| [Other two-face constructions](exploration/arguments/tours-on-opposite-faces.md) | Includes triangular halves with [free endpoints](exploration/arguments/plane-sections-and-free-endpoints.md), [adjacent endpoints](exploration/arguments/adjacent-and-opposite-endpoints.md), and the earlier [joint budget](exploration/arguments/joint-two-face-budget.md). |

## Reproduce the results

Use Node.js 22 or later. From the repository root, `npm run verify` runs the small exact checks and confirms the archived evidence hashes. The [full replay instructions](verification.md) cover the larger certificates without rerunning the searches. The [exploration directory](exploration/) contains the supporting arguments, programs, and archives. Compile the note by running `tectonic main.tex` in [note](note/) and inspect the resulting PDF.

To cite this investigation, use **Pablo Torres, “Cubed tour lengths in the unit cube: Exact bounds for five, six and seven points,” 5 December 2026**, with the version or commit you examined.
