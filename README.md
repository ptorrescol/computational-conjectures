# Computational Conjectures

Investigating published mathematical conjectures through computation and rigorous analysis, searching for proofs, counterexamples, and new insights.

A research project by **Pablo Torres**, an Applied Mathematics undergraduate at IE University. Each investigation follows a mathematical question from its original statement through computational exploration and mathematical arguments, with notes and code that others can inspect and reproduce.

[Explore the investigations](#investigations) · [Read the research approach](docs/methodology.md) · [Reproduce the findings](#reproduce-the-findings)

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

### Independent rediscoveries

These investigations include a result or example I found independently that had already appeared in earlier work. Each case credits the earlier source and identifies any additional result proved here.

| Investigation | Finding | Current status |
| --- | --- | --- |
| [Cross-intersecting matchings of triples](investigations/independent-rediscoveries/furedi-imolay-schweitzer-cross-intersecting-matchings/) | Sharp bound 24 and a classification of all violations of the proposed bound 20 | The affine-plane example was published earlier. The sharp upper bound and classification have analytic proofs and executable checks. Independent review is pending. |

## A small example with a larger consequence

Which connected graph with four edges maximizes the sum of the Randić and reciprocal Randić indices? For this case, Gao's Conjecture 5.1(2) proposes a four-cycle, where every vertex has two neighbours.

A triangle with one extra vertex attached to it gives a larger value:

```mermaid
graph TD
    v1((1)) --- v2((2))
    v2 --- v3((3))
    v3 --- v1
    v1 --- v4((4))
```

This graph scores approximately **10.524877**, compared with **10** for the four-cycle. An exact inequality establishes the strict difference. The example contradicts the proposed description of a maximizer; it does not need to be the best graph itself.

[Read the illustrated note](investigations/new/gao-2026-conjecture-5-1-2/note/note.pdf) · [Inspect the examples](investigations/new/gao-2026-conjecture-5-1-2/examples.json) · [View the verifier](investigations/new/gao-2026-conjecture-5-1-2/verify.cjs)

## Cubed tour lengths in the unit cube

The cube-tour investigation reduces a continuous geometry problem to boxes that can be certified with exact arithmetic. It proves the sharp supremum for five through seven points and records the analytic approaches to arbitrary point sets, including the limits of the flow and tour-joining arguments.

[Read the note](investigations/new/gordeev-unit-cube-cubed-tour/note/note.pdf) · [Replay the certificates](investigations/new/gordeev-unit-cube-cubed-tour/verification.md) · [Read the original question](https://arxiv.org/html/2611.03403#S4)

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
