# Research and release process

1. Record the exact statement, source version, page, definitions, and all hypotheses. Check for corrections and known resolutions before a substantial search.
2. Set a bounded exploration plan. Record algorithms, inputs, seeds, parameter ranges, computational resources, and stopping conditions.
3. Extract candidate examples into explicit machine-readable data. Verify admissibility and comparisons separately from the search. Prefer exact arithmetic and short proofs to floating-point evidence.
4. Explain why the comparison addresses the complete class described by the conjecture. Be precise about connectedness, vertex count, repeated edges, and whether a search was exhaustive.
5. Keep negative and interrupted searches distinguishable. A finite search is not an infinite proof. An asserted symbolic identity should be proved analytically, even if sample values are checked by code.
6. Request independent mathematical review and investigate prior work. Record queries, dates, coverage limits, relevant earlier results, and factual correspondence status. Author confirmation alone does not establish priority.
7. Prepare a self-contained public note, code, small input files, expected outcomes, and version information. Keep the main README's short AI-assistance paragraph; do not append generic Scope or Preparation sections to notes.
8. After local author review, publish to the verified GitHub account. Archive a stable, independently checked investigation package on Zenodo. New results or corrections receive new versions. Do not promise a result can never change.

## Repository boundary

Initialize Git only inside `computational-conjectures`. The enclosing `MathResearch` directory is not a repository created by this project. Before a first push, verify the Git root, review the complete file list, confirm the destination account/repository, and obtain the author's approval.

## What an investigation needs

Start with a README and metadata. Add statement/reference records, explicit examples, a verifier, a note, or exploration files as needed. There is no requirement for every investigation to have identical subdirectories.

## Status vocabulary

- Mathematical evidence: candidate / numerical evidence / exact argument prepared / independently reviewed.
- Originality: not assessed / search in progress / no prior resolution located / previously known. Record the basis; do not claim an exhaustive proof of priority.
- Publication: local draft / public draft / submitted / accepted / published.

For timed or randomized runs, retain the seed, stopping rule, runtime, dependency versions, and exact inputs. CPU timings may vary. Never infer exhaustive coverage from the absence of a hit or from a partial enumeration's best value.
