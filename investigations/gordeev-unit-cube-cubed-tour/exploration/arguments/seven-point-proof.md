# Cubed tour lengths for seven points in the unit cube

For every set of seven distinct points in the three-dimensional unit cube, there is a tour whose sum of cubed Euclidean edge lengths is strictly less than $8\sqrt{2}$. The supremum over seven-point sets of their minimum tour cost is $8\sqrt{2}$. This establishes the seven-point case of [Gordeev's Question 4.1](https://arxiv.org/html/2611.03403#S4).

## Coverage of the continuous domain

Stretch each nonconstant coordinate to span $[0,1]$. For a constant coordinate, give two different point labels the values zero and one. Pairwise distances can only increase, and distinct labels at different locations remain distinct. For each axis choose a pair of labels touching its opposite faces. Up to relabeling points, permuting axes and reflecting coordinates, there are eight possible contact patterns. Three unordered pairs can contain at most six labels, so the list is the same as for six points.

Each pattern has 15 free coordinates. Seven longest-side bisections partition it into 128 starting boxes. The two jobs and the analytic check account for all branches.

| Branches | How they are covered |
|---|---|
| 268,135 leaves from job 42542 | Exact certificates replayed in job 42552 |
| 73 previously pending boxes | [Quarter-radius tetrahedral neighborhood argument](seven-point-results.md#a-larger-analytic-neighborhood) |
| 389 other pending boxes | Subdivided into 21,833 leaves certified in job 42552 |

An interval audit verified that the original leaves and pending paths partition every starting box. It also checked that the 73 analytic boxes and the 389 continuation roots account for precisely the original pending paths. The continuation leaves partition each of those 389 roots. The continuation was allowed to bisect to spacing $1/32$, and all its saved paths finished by the depth corresponding to the original $1/16$ grid.

## Why the certificates give the strict bound

The computation uses individual tours and fixed averages of tours sharing up to three specified edges. Any such average bounds the minimum tour cost from above. Its cost is a convex function of the full configuration, so a bound at all vertices of a box applies throughout the box. Some boxes are certified directly by taking separate upper bounds on all contributing edge lengths. Others fall entirely in one of the proved tetrahedral neighborhoods.

For a box on grid $1/g$, let $q$ be the squared distance between the integer coordinates of an edge. Its cubed length is $q\sqrt q/g^3$. For fixed tour weights, the verifier compares the corresponding nonnegative integer combination of $q\sqrt q$ to a multiple of $\sqrt2$. It subtracts exact multiples of $\sqrt2$ and uses outward integer bounds on the remaining radicals. An ordinary corner certificate permits equality only when two point labels coincide. Away from the box vertices the inequality is strict. The positively weighted edges contain a connected tour, so equality in the strict convexity of the cubed norm would require all its edge vectors to agree between the configurations being averaged. They could then differ only by a translation, which the fixed face coordinates exclude. The analytic certificate also gives strictness for distinct points.

## Sharpness

Use the four alternating cube corners and move three further points toward one corner. In the limit any tour has at least four inter-corner edges, each of length $\sqrt2$, and a tour that visits the coincident labels consecutively has exactly four. The minimum over the finitely many labeled tours is continuous. Distinct seven-point sets can therefore approach $4(\sqrt2)^3=8\sqrt2$.

## Evidence and replay

- [Job 42542 archive](../recorded/cube-seven-42542-results.tar.gz) contains all 1,024 original task reports. SHA-256 is bf8dc3df573c529211d1a08cb5bc7dae5367674e95ec3e55058abd14764066f1.
- [Job 42552 archive](../recorded/cube-seven-resume-42552-results.tar.gz) contains 389 continuation reports and 1,024 successful original-replay receipts. SHA-256 is 3346f85b7d5619514c76cdc7bfcf8953386abf91fe813a9e08bc9f3463cbc56e.
- [Continuation replay](../verify-seven-continuation.mjs) verifies each new leaf, reconstructs the partition of each continuation root, and checks the 73 analytic boxes.

Extract the two archives into separate directories. From this investigation directory, the following commands validate the original file hashes and frontier, then replay the new certificates.

    node exploration/runs/cube-seven-resume/run.mjs --preflight <first-extraction>/results/42542
    node exploration/verify-seven-continuation.mjs <second-extraction>/results/42552 4

The original exact replay was performed on the cluster in job 42552. It can also be rerun using the original verifier on an allocated compute node. A full single-worker replay of the original set may take substantially longer than the parallel cluster run.

    node exploration/runs/cube-tour-seven/run.mjs --replay <first-extraction>/results/42542

External mathematical review and priority confirmation are pending.
