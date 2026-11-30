# Correctness assessment

Updated 30 November 2026.

The two finite counterexamples have exact comparisons against every candidate of the conjectured form for their parameters. The infinite family has an analytical argument supported by exact polynomial checks. The main verifier and all five tests passed on 30 November 2026. Independent mathematical review is pending.

## Statement and hypotheses

The assessment concerns Gao's **Conjecture 5.1(2)**, printed page 14 of the publisher version identified in [source.md](source.md). That file records the definitions checked on pages 7–8 and the connected interpretation used here.

The examples in [examples.json](examples.json) are simple connected uniform hypergraphs. The verifier checks vertex labels, distinct edges, uniformity, vertex coverage, connectedness, edge counts, and the strict binomial interval in the conjecture. No tree or linearity assumption is imposed by the statement under study.

## Mathematical arguments

The [research note](note/note.pdf) and its [LaTeX source](note/main.tex) give three arguments:

| Result | Exact comparison |
| --- | --- |
| Graph with four edges | The conjectured form forces a four-cycle with objective 10. The triangle with a pendant edge has objective greater than 311/30, hence greater than 10. |
| 3-uniform hypergraph with five edges | Every proposed candidate is 3-regular. The witness exceeds their common objective by (597 − 266√3)/36 > 65/36 > 0. |
| Infinite graph family | For each integer n ≥ 7, the complete graph K_n with a new pendant vertex has objective greater than a lower bound L_n, while every proposed candidate has objective at most U_n. The identity L_n − U_n = (n − 1)(n − 7)/2 ≥ 0 gives strict separation, including n = 7. |

These are separate claims with separate supporting arguments. The infinite conclusion follows from the inequalities for every n ≥ 7, rather than from a finite sample. Refuting the proposed form requires no claim that the witnesses are global maximizers. Part (1) is a separate statement.

## Computational verification

The small [verifier](verify.cjs) reads the explicit examples directly, separately from the optional discovery scripts in [exploration](exploration/).

- Reconstructs the recorded degree sequences and edge products.
- Enumerates all connected candidates on the proposed vertex sets satisfying the degree condition: three labelled graphs and twelve labelled 3-uniform hypergraphs.
- Establishes both strict separations using outward-rounded integer square-root bounds at scale 10^18. Displayed decimal approximations do not decide the comparisons.
- Checks the rational inequalities used for the finite examples and the infinite-family polynomial identity with exact integers. It additionally checks the family parameter conditions and the factored expression for n = 7 through 100; these samples do not replace the analytical proof.

From the repository root, with Node.js 22 or later:

~~~sh
npm run verify
npm test
~~~

On 30 November 2026, the investigation verifier passed with both strict separations and the family identity confirmed. All five tests passed, including rejection of a substituted cycle, malformed examples, and incorrect stored degrees, plus checks of integer square-root bounds beyond floating-point precision. No optional discovery search was run.

## Independent review

The mathematical note, examples, and executable checks are available for review. No independent mathematical review has been recorded. The next step is review of the source interpretation, finite comparisons, and infinite-family inequalities by a graph theory or combinatorics specialist, recording the version examined, comments, and responses.

Pablo reports sending the author an email; no reply has been reported. Correspondence alone does not constitute a completed review. The existing calculations and automated checks are not an independent human review or proof-assistant certification.

## Assessment history

- **29 November 2026:** source interpretation, exact arguments, examples, and executable checks documented in the investigation materials.
- **30 November 2026:** consolidated this assessment from those materials and reran the verifier and five tests successfully. This records the existing evidence; it adds no independent review.
