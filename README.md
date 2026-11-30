# Computational Conjectures

Mathematical investigations by **Pablo Torres**, an Applied Mathematics undergraduate at IE University. This project explores published conjectures through computation, explicit examples, and mathematical arguments.

Each investigation explains the original claim, records what was checked, and provides the material needed to reproduce its findings. A computed candidate, an exact argument, an independent review, and a claim of originality are recorded separately.

## Investigations

| Case | Finding | Verification | Originality | Publication |
| --- | --- | --- | --- | --- |
| [Gao (2026), Conjecture 5.1(2)](investigations/gao-2026-conjecture-5-1-2/) | Two small counterexamples and an infinite family for ordinary graphs | Exact arguments and executable checks; external review pending | Unconfirmed | Public research note; not independently reviewed |

## Reproduce the main findings

Install Node.js 22 or newer, then run from this directory:

```sh
npm run verify
npm test
```

There are no third-party JavaScript dependencies and no installation step. Verification is small and runs locally. Optional historical searches have separate instructions and are not run by these commands. Compiling the notes requires a LaTeX installation or Overleaf.

## Structure

- `investigations/`: self-contained cases, with only the files each needs.
- `docs/templates/investigation/`: a small starting point for a new case.
- `docs/methodology.md`: the research, verification, review, and release process.
- `scripts/`: the project-wide verification runner.
- `tests/`: checks that the verification rejects invalid evidence.

The Git repository starts **in this folder**. Its parent `MathResearch` directory is not part of the repository.

## AI assistance

AI tools assist with finding candidate problems, exploring constructions, writing code, and preparing drafts. The project records explicit inputs, exact arguments, and reproducible checks so the results can be assessed independently. AI output and numerical experiments are not treated as independent peer review; the author is responsible for understanding, checking, and accurately presenting released work.

## Review and releases

This repository shares ongoing research, including findings awaiting independent review. No Zenodo deposit or journal submission has been made. We plan to archive stable, reviewed investigation packages on Zenodo. Updates to an archived investigation receive new versions. A DOI is not mathematical certification or proof of historical priority.

Author-facing correspondence and drafts are kept separately from the public-facing investigation. The project is maintained at https://github.com/ptorrescol/computational-conjectures.

## Citation and reuse

See [CITATION.cff](CITATION.cff). For a specific finding, cite that investigation's note and, once available, its version-specific DOI. No DOI has been assigned. Code is licensed under MIT; research notes, documentation, and diagrams under CC BY 4.0. See [LICENSE.md](LICENSE.md) for coverage and third-party exclusions.
