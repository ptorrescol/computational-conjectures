# Toward a diameter bound

These are proofs I wrote and checked on small cases. Nobody else has reviewed them. They do not bound the diameter of a 28-point set in general, but they reduce the problem to two specific gaps.

**Conventions.** `X` has 28 lattice points and squared distances `a_1 < ... < a_S`, with `S ≤ 12`. Since g(6) = 13, `S ≥ 7`. Here g(k) is the largest planar set with k distances: 1, 3, 5, 7, 9, 12, 13 for k = 0 to 6 (Erdős–Fishburn; Wei). `X` is primitive if, after one point is moved to 0, no non-unit Eisenstein integer divides all its points.

## Theorem 1: no huge jump among the large distances

For every `j` with `S-6 ≤ j < S`, `a_{j+1} < 250000 · a_j³`. Hence

`diameter² = a_S < 250000^364 · (a_{S-6})^729`.

Suppose instead that `a_{j+1} ≥ 250000 a_j³`. Write `d = √a_j ≥ 1`, `E = √a_{j+1} ≥ 500d³`, and `s = S-j ≤ 6` for the number of large distances.

**Clusters.** If `|xy| ≤ d` and `|yz| ≤ d`, then `|xz| ≤ 2d < E`, so `|xz| ≤ d`. "Distance at most d" is therefore an equivalence relation. It splits `X` into `m ≥ 2` clusters of diameter at most `d`, with all distances between clusters at least `E`.

**Two clusters.** Clusters `A` and `B` have at least `(|A|+|B|-1)/2` distinct distances between them.

Fix `a0`, `b0` and put `u = b0-a0`, `R = |u| ≥ 14d³`. For `a = a0+x` and `b = b0+y`, the squared distance is

`F = R² + 2u·(y-x) + |y-x|²`, with `0 ≤ |y-x|² ≤ 4d²`.

- *Case 1: `|2u·v| > 4d²` for every nonzero difference `v` within `A` or within `B`.* Sort `A` by decreasing `u·x` and `B` by increasing `u·y`. Walk through them one step at a time. This gives `|A|+|B|-1` pairs, and each step raises `2u·(y-x)` by more than `4d²`, so the distances strictly increase.
- *Case 2: some such `v` has `|2u·v| ≤ 4d²`.* Let `v0` be the primitive lattice vector along `v`, so `|v0| ≤ d` and `|u·v0| ≤ 2d²`. Split `b-a` into a part `X` normal to `v0` and a part `Y` along it, so `F = X²+Y²`.
  - `Y²` varies by at most `16d³/|v0|`.
  - Lattice lines parallel to `v0` are `√3/(2|v0|)` apart, and `X ≥ R-2d²-2d`. So different values of `X` change `X²` by at least `√3(R-2d²-2d)/|v0| > 16d³/|v0|`.
  - Pairs with different `X` therefore have different distances. Walk through the lines of `A` and of `B` parallel to `v0` as in Case 1. A step joining lines with `q` and `r` points adds at least `(q+r-1)/2` values of `Y²`. Summing over the walk gives at least `(|A|+|B|-1)/2`.

**Groups.** Two distances between the same pair of clusters differ by at most `2d`. Group the `s` large distances by chains of gaps at most `2d`. Each pair of clusters uses one group, and a pair using a group of `e` distances has `|A|+|B| ≤ 2e+1`.

**How many clusters.** Choose one point per cluster.

- At most `g(s)` clusters in total.
- At most 3 clusters if every pair of them uses one group. Among four points in the plane the largest distance is at least `√2` times the smallest, but here the ratio is at most `1.02`.
- At most 7 clusters if every pair uses one of only two groups. Around one point there are at most 3 clusters at each of the two scales. I proved this with angle windows: the angles lie in [58.69°, 61.33°], or within a window of width 32.12°.

**Counting.** Two clusters of size at least `c` need a group with `e ≥ c`. Summing over `c` for every way to split `s ≤ 6` large distances into groups bounds the number of points by 4, 7, 11, 15, 20 and 27 for `s` = 1 to 6. All are below 28. The tightest case is three groups of two: one cluster of 3 points and twelve of 2.

## Theorem 2: unbounded diameter forces a flexible set

If primitive 28-point lattice sets with at most 12 distances have unbounded diameter, then there is a continuous family of 28-point planar sets with at most 12 distances, no two of them similar with the labelling kept.

Label the points and move the first two to 0 and 1. Each way of sorting the 378 pairs into at most 12 equal-length classes gives a finite system of polynomial equations. Two primitive sets with the same normalised shape differ by a unit factor, so they have the same diameter. Unbounded diameter therefore gives infinitely many shapes. Infinitely many of them solve one system, and an infinite real semialgebraic set contains a nonconstant arc.

So if every 28-point planar set with at most 12 distances is rigid, a diameter bound exists. The argument gives no number.

## What any proof must handle

The points `α + tβ` with

- `α = 0` and `β` equal to 0 or one of the six units
- `α = (1,1)` and `β` in {0, (1,0), (0,1), (1,-1)}
- `α = (-1,2)` and `β` in {0, (-1,1), (-1,0), (0,1), (1,0)}

form 16 points with at most 12 distances for every integer `t`. When 3 does not divide `t`, the set is primitive, and its diameter grows without bound. `verify.cjs` checks this exactly. So a diameter bound has to use more than 16 points.

## Where the argument stops

Two cases remain open:

- jumps among the five smallest distances
- primitive sets whose distances are all huge

The first needs bounds for lattice sets with 7 to 10 distances, which are open. Recent preprints claim the planar values g(7) = 16 and g(8) = 19, but not yet g(9) or g(10). The second is the rigidity question in Theorem 2.
