# Computational Conjectures

Investigating published mathematical conjectures through computation and rigorous analysis, searching for proofs, counterexamples, and new insights.

A research project by **Pablo Torres**, an Applied Mathematics undergraduate at IE University. Each investigation follows a mathematical question from its original statement through computational exploration and mathematical arguments, with notes and code that others can inspect and reproduce.

[Featured investigations](#featured-investigations) · [All investigations](#investigations) · [Read the research approach](docs/methodology.md) · [Reproduce the findings](#reproduce-the-findings)

## Featured investigations

### Cubed tour lengths in the unit cube

For five, six and seven distinct points in the unit cube, the sharp supremum of the minimum sum of cubed tour-edge lengths is **8√2**. Exact certificates cover the continuous coordinate domain for each of those sizes. The general bound for arbitrary finite point sets remains open.

[Read the proof note](investigations/new/gordeev-unit-cube-cubed-tour/note/note.pdf) · [Replay the certificates](investigations/new/gordeev-unit-cube-cubed-tour/verification.md)

### Cubic clique growth in Kneser XOR-powers

For every fixed set size k ≥ 4, the clique number grows on the order of **n³** for both five and six XOR factors, where n is the ground-set size. This refutes the conjectured quadratic growth. The construction also gives lower bounds that beat the predicted exponent for infinitely many other factor counts.

[Read the proof note](investigations/new/furedi-imolay-schweitzer-kneser-xor-growth/note/note.pdf) · [Run the verification checks](investigations/new/furedi-imolay-schweitzer-kneser-xor-growth/verification.md)

### Sharp symmetric section bounds in John position

An explicit centrally symmetric polytope attains the general section-volume bound for **every section dimension below the ambient dimension**. The proposed cube factor holds exactly when the section dimension divides the ambient dimension. The construction extends earlier Hadamard examples and attains the bounds simultaneously across any prescribed orthogonal decomposition.

[Read the proof note](investigations/new/ivanov-langi-naszodi-sagmeister-john-section-volume/note/john-section-volume.pdf) · [Read the related work](investigations/new/ivanov-langi-naszodi-sagmeister-john-section-volume/literature.md)

## Investigations

The project explores problems across mathematics. Each investigation links to its result, supporting evidence, and reproduction instructions.

### New investigations

These are results developed in this project for which the checks to date found no matching earlier result. Each case records the scope of its priority check and its review status.

| Investigation | Finding | Current status |
| --- | --- | --- |
| [Gao (2026), Conjecture 5.1(2)](investigations/new/gao-2026-conjecture-5-1-2/) | Two explicit counterexamples and an infinite family for ordinary graphs | Exact arguments and executable checks prepared. Independent review and originality remain open. |
| [Gordeev (2026), Question 4.1](investigations/new/gordeev-unit-cube-cubed-tour/) | Sharp supremum 8√2 for five, six and seven points, with geometric bounds for several arbitrary-size families | Exact certificates and replay programs available. Independent review, priority, and the universal bound remain open. |
| [Füredi, Imolay and Schweitzer (2026), Conjecture 5](investigations/new/furedi-imolay-schweitzer-kneser-xor-growth/) | Cubic clique growth for five and six XOR factors, with counterexample families for infinitely many factor counts | Analytic proof and executable checks available. No prior higher-power refutation located. Independent review is pending. |
| [Minimum Graovac–Ghorbani index at odd girth](investigations/new/majstorovic-ergotic-odd-unicyclic-gg/) | The unique minimizer at even order is the cycle on n−1 vertices with one leaf | Analytic proof prepared. Independent review and priority confirmation are pending. |
| [Bao and Yu (2025), Conjecture 5](investigations/new/bao-yu-twelve-distances/) | Sharp maximum of 27 points for twelve distances at lattice diameter at most six, attained with two diameter pairs | Exact finite proof and verifier available. The unrestricted maximum and priority remain open. |
| [Cruickshank, Dewar and Kitson, Conjecture 4.20](investigations/new/cruickshank-dewar-kitson-norm-connectivity/) | Counterexamples in every odd dimension from five onward, with exact optima in dimensions four and five | Analytic proof and exact verifier available. Independent review and priority confirmation are pending. |
| [Ake et al. (2025), stack-sorting volume](investigations/new/ake-et-al-stack-sorting-volume/) | Counterexamples to the intrinsic Euclidean volume bound and an exponential lower bound from repeated blocks | Analytic proof and exact verifier available. The unrestricted maximum and priority remain open. |
| [Ivanov, Lángi, Naszódi and Sagmeister, Conjecture 5.10](investigations/new/ivanov-langi-naszodi-sagmeister-john-section-volume/) | The general symmetric section bound is sharp in every dimension pair, and the proposed cube factor fails when the section dimension does not divide the ambient dimension | Analytic proof available. Earlier Hadamard examples are credited. Independent review and priority confirmation are pending. |
| [Bašić et al., Conjecture 18](investigations/new/basic-et-al-two-one-visibility-clean-ten/) | Ten vertices in one turn on triangle-free cubic graphs of order at least 12 and triangle-free graphs of minimum degree three of order at least 21 | Analytic proof and exact Heawood replay available. The general conjecture and priority remain open. |
| [Chen and Jia, Conjecture 8.2](investigations/new/chen-jia-generalized-markov-ordered-uniqueness/) | An infinite family of equal maxima in distinct strictly decreasing generalized Markov triples | Analytic counterexample family and exact bounded replay available. Independent review and priority are pending. |
| [Lee, Vindas-Meléndez and Wang, suffix swaps](investigations/new/lee-vindas-wang-snake-ehrhart-swap-5-3/) | Gamma coefficients weakly decrease at equal-letter cuts, and the top three Ehrhart power coefficients decrease strictly | Analytic proof available. Lower coefficients and priority remain open. |
| [Brazitikos and Pandis, Conjecture 5.2](investigations/new/brazitikos-pandis-restricted-cross-polytope-maximum/) | Exact maximizing restricted cross-polytope sections in dimensions 2 through 34, with a one-parameter reduction in every dimension | Analytic reduction and exact certificates available. Higher dimensions and priority remain open. |
| [Allagan et al., Conjecture 8.3](investigations/new/allagan-et-al-sharp-list-adjunction/) | Sharp adjunction for at most two distinct lists per intersection component and for certain sunflower components | Analytic proof available. An earlier counterexample to the unrestricted claim is credited. |
| [Dubin and Peled, rigidity and weak saturation](investigations/new/dubin-peled-general-position-rigidity-weak-saturation/) | The converse to Kalai holds through order d+4, with a stress obstruction for additional complementary cores | Analytic proof available. Higher orders, independent review and priority remain open. |
| [Schejter, complex illumination in dimension three](investigations/new/rotem-schejter-slomka-complex-ordinary-illumination/) | Fifteen explicit directions for the three-dimensional product, optimal among projected pair differences | Analytic proof and exact phase replay available. The unrestricted fourteen-direction question and priority remain open. |
| [Cheong, Kang and Kim, even-dimensional distance threshold](investigations/new/prime-field-prescribed-distance-threshold-logarithmic-obstruction/) | Sets of size on the order of p^(d/2) log p / log log p omitting any prescribed nonzero squared distance | Analytic construction and two fixed grid checks available. Earlier lattice examples are credited. |
| [Dósa, Lángi and Tuza, unit-square covers](investigations/new/dosa-langi-tuza-five-square-boundary-opposite-side/) | An analytic proof of the opposite-side boundary subcase and two restricted six-square obstructions | Analytic proofs available. The general six-square conjecture and priority remain open. |
| [Abdullaev, Conjecture 2.16](investigations/new/abdullaev-continuous-gh-infinite-sup-products/) | Exact continuous Gromov–Hausdorff distance 1/4 between infinite sup products with arbitrarily small factor distances | Analytic counterexample available. Independent review and priority are pending. |
| [Kalisnik and Lesnik, cubical magnitude determinant](investigations/new/kalisnik-lesnik-skew-cubical-determinant/) | Two-center counterexample and corrected coefficient for arbitrary finite center sets | Exact |
| [Bezdek, mean width of congruent ball intersections](investigations/new/bezdek-intersection-congruent-balls-mean-width/) | Four-ball counterexample under continuous pairwise contraction in every dimension at least three | Exact |
| [Marc, chamber edge isoperimetry](investigations/new/marc-chamber-edge-isoperimetry-few-hyperplanes/) | Exact chamber boundary bounds for few hyperplanes and a general cube-profile criterion | Partial |
| [Randall Shaw, deletion-shadow signature prefixes](investigations/new/randall-shaw-deletion-shadow-signature-prefix/) | Two explicit counterexamples and exact ternary optima for the stated classes | Exact |
| [Fernique and Pchelina, opposite faces of FM-tetrahedra](investigations/new/fernique-pchelina-fm-tetrahedron-opposite-face/) | General separation lemma proving the opposite-face conjecture | Exact |
| [Song, Dalfo, Fiol and Zhang, token graph Laplacian radius](investigations/new/song-dalfo-fiol-zhang-token-radius-connected/) | Proof for connected graphs, quantitative gap, and unrestricted equality classification | Exact |
| [Fernando and Kousik, permutation polynomial questions](investigations/new/fernando-kousik-g-polynomial-questions-6-1-and-6-3/) | Classification at q=4 and exclusions for larger q outside degree four, with an additional degree-four obstruction | Partial |

### Independent rediscoveries

These investigations include a result or example I found independently that had already appeared in earlier work. Each case credits the earlier source and identifies any additional result proved here.

| Investigation | Finding | Current status |
| --- | --- | --- |
| [Cross-intersecting matchings of triples](investigations/independent-rediscoveries/furedi-imolay-schweitzer-cross-intersecting-matchings/) | Sharp bound 24 and a classification of all violations of the proposed bound 20 | The affine-plane example was published earlier. The sharp upper bound and classification have analytic proofs and executable checks. Independent review is pending. |

## Research approach

Investigations begin with the precise conjecture and relevant literature. Bounded computational experiments help identify promising patterns and constructions, which are then studied through exact calculations and mathematical arguments. Each case records what its evidence establishes and what remains unresolved.

The [research approach](docs/methodology.md) explains this process in more detail. For checking a finding or suggesting a contribution, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Reproduce the findings

With Node.js 22 or newer installed, run these commands from the repository root:

```sh
npm run verify
npm test
```

There are no third-party JavaScript dependencies or packages to install. These commands run the main verifiers and tests. The cube-tour investigation has [separate replay commands](investigations/new/gordeev-unit-cube-cubed-tour/verification.md) for the larger saved certificates. Instructions for compiling a research note are provided alongside that note.

## AI assistance

AI tools assist with finding candidate problems, exploring constructions, writing code, and preparing drafts. Pablo is responsible for understanding, checking, and accurately presenting the work. Explicit arguments and reproducible checks allow readers to assess the findings; AI assistance does not constitute independent mathematical review.

## Citation and licensing

To cite the overall project, see [CITATION.cff](CITATION.cff). For a specific finding, cite its investigation note and version. Review, originality, and publication status are recorded within each investigation.

Code is licensed under **MIT**; research notes, documentation, and diagrams under **CC BY 4.0**. See [LICENSE.md](LICENSE.md) for the full terms and third-party exclusions.
