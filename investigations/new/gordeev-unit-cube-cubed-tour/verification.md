# Verification and run records

The reported bound for five, six and seven distinct points follows from complete continuous-domain coverage. Exact arithmetic and replay checks support the numerical steps. Independent mathematical review is pending.

## Search and coverage counts

| Run | Starting boxes or continuation roots | Processed boxes | Corner evaluations | Certified leaves |
| --- | ---: | ---: | ---: | ---: |
| Four points, local | 6 | 54 | — | 30 |
| Five points, local | 7 | 1,577 | 622,674 | 792 |
| Six points, job 42515 | 512 | 38,614 | 108,900,450 | 19,563 |
| Seven points, job 42542 | 1,024 | 535,756 | 10,748,660,125 | 268,135 |
| Seven points, continuation job 42552 | 389 | 43,277 | 930,500,343 | 21,833 |
| Seven-point search total | 1,024 original roots | 579,033 | 11,679,160,468 | 289,968 |

The seven-point proof also covers 73 analytically certified pending boxes. The continuation replayed the 268,135 original leaves separately. Corner counts describe visits during the box search, can revisit the same corner and exclude that replay. The recorded launcher elapsed times were 14.052 seconds for job 42515, 176.484 seconds for job 42542, and 46.162 seconds for job 42552.

Job 42515 also ran eight seeded samples at each of sizes seven and eight. It recorded 26,174,350 seven-point and 26,955,069 eight-point evaluations. Neither sample found an exact counterexample. These are sample counts, distinct from the exact seven-point runs. The eight-point sample leaves the claim unresolved.

## Local checks and full replay

From this investigation directory, run `node verify.cjs` to check the [tetrahedral example](examples.json), enumerate the four- and five-point certificates, and verify the SHA-256 digests of the three archived job results. The repository-wide check invokes the same script. Full replay takes longer and uses the saved certificates.

The following POSIX shell commands extract the evidence and check the six-point leaves, validate the original seven-point partitions and frontier, and check the new seven-point certificates. On Windows, use an empty directory of your choice and the same Node commands after extraction.

```sh
review=$(mktemp -d)
for archive in exploration/recorded/*.tar.gz; do
  tar -xf "$archive" -C "$review"
done
node exploration/verify-six-point.mjs "$review/results/42515"
node exploration/runs/cube-seven-resume/run.mjs --preflight "$review/results/42542"
node exploration/verify-seven-continuation.mjs "$review/results/42552" 4
```

The six-point verifier is a separately written implementation. The seven-point preflight checks the hashes of all original task reports, each prefix partition, and the division of the 462 pending boxes into 73 analytic boxes and 389 continuation roots. The continuation verifier checks the 21,833 new leaves and the 73 analytic boxes. The returned job 42552 records replay of all 268,135 original leaves. To reproduce that part locally, run the original verifier with the extracted results:

```sh
node exploration/runs/cube-tour-seven/run.mjs --replay "$review/results/42542"
```

The first-run replay should report 1,024 units, 976 complete units and 268,135 leaves. Its status is `PARTIAL` because those saved results predate the continuation. This command can take substantially longer than the parallel replay on the university cluster.

| Archive | SHA-256 |
| --- | --- |
| [42515](exploration/recorded/cube-tours-42515-results.tar.gz) | `54520c454c4350fecefc9997e96d8f0ee5916f74f602887b9a459ef1ed125677` |
| [42542](exploration/recorded/cube-seven-42542-results.tar.gz) | `bf8dc3df573c529211d1a08cb5bc7dae5367674e95ec3e55058abd14764066f1` |
| [42552](exploration/recorded/cube-seven-resume-42552-results.tar.gz) | `3346f85b7d5619514c76cdc7bfcf8953386abf91fe813a9e08bc9f3463cbc56e` |

The exact logic is explained in the [five-point proof](exploration/arguments/five-point-proof.md), [six-point proof](exploration/arguments/six-point-proof.md), and [seven-point proof](exploration/arguments/seven-point-proof.md). These proofs use known facts about convexity and explicit analytic neighborhood lemmas. A matching archive hash confirms file identity. The replay and analytic arguments establish the coverage and inequalities.

## Opposite-face checks

From the investigation directory, run the standard-library Python checkers:

```sh
python exploration/verify-diagonal-pair.py
python exploration/verify-two-face-joins.py
```

The diagonal-pair check independently verifies the endpoint inequality on 72 strict boxes and two boxes covered by the [hand proof](exploration/arguments/diagonal-pair-proof.md). The [unrestricted two-face certificate](exploration/arguments/unrestricted-two-face-estimate.md) checks 18,012 strict boxes at maximum depth 44 and proves the bound below 11.7. These computations vary four or eight scalar coordinates of cut endpoints. Their bounds apply independently of point-set size.
