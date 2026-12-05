# Cubed tour lengths for six points in the unit cube

For every set of six distinct points in the unit cube, there is a tour whose sum of cubed Euclidean edge lengths is strictly less than $8\sqrt2$. The supremum of the minimum tour cost over six distinct points is $8\sqrt2$. This addresses the six-point case of [Gordeev's Question 4.1](https://arxiv.org/html/2611.03403#S4).

## Geometric reduction

Apply the coordinate stretching from the [five-point proof](five-point-proof.md). Stretch each nonconstant coordinate to span $[0,1]$. For a constant coordinate, assign zero and one to two different labels. Every pairwise distance is weakly increased, and any pair that was distinct remains distinct.

On each axis choose a pair of labels touching opposite faces. Coordinate permutations, reflections and relabeling leave eight possible patterns for the three unordered pairs. The seven from five points are joined by three disjoint pairs, which require six labels. The six fixed face coordinates leave 12 free coordinates per pattern. Each pattern is split into 64 boxes by six successive longest-side bisections. Ties are resolved by the first coordinate in point-label and axis order.

On every certified subbox, the recorded cost function is either the cost of one fixed tour, the average over tours containing one fixed edge, or the average over tours containing two fixed edges. Each is convex as a function of the point coordinates. The minimum tour cost is at most any of these functions. Integer comparisons at the corners bound the function by $8\sqrt2$ throughout the subbox. The comparisons are strict at any corner representing six distinct points. For a configuration other than a corner, strictness follows from strict convexity. Indeed, the edges contributing to the chosen function contain a connected tour. Two configurations agreeing on the vectors of all those edges can differ only by a translation, which is impossible for distinct configurations with the six face coordinates fixed.

## Exact certificate and coverage

All certificate coordinates are integers divided by eight. For one edge, let $q$ be the squared distance between its integer-coordinate endpoints. After clearing the common denominator, an edge contributes $q\sqrt q$ and the target for a sum over $m$ tours is $8^4 m\sqrt2$. The replay cancels exact multiples of $\sqrt2$, upper-bounds remaining positive terms by integer square-root enclosures, and lower-bounds the remaining positive target. Equality is accepted only when the comparison is exact and two labels coincide.

The [returned archive](../recorded/cube-tours-42515-results.tar.gz) contains the final Slurm output, manifest, and 528 task reports. The six-point records cover all 512 starting boxes with 19,563 disjoint leaves, with zero skipped branches. Every leaf retains its bisection path and a tour or average identifier. The [independent replay implementation](../verify-six-point.mjs) checks the prefix intervals for complete coverage and then checks each leaf's corners. It generates square-root enclosures by integer bisection using a different precision from the original verifier. The job archive SHA-256 is `54520c454c4350fecefc9997e96d8f0ee5916f74f602887b9a459ef1ed125677`.

After extracting the returned archive, run the replay from this investigation directory and replace `<extracted-directory>` with the extraction location.

```text
node exploration/verify-six-point.mjs <extracted-directory>/results/42515
```

## Sharpness

Take the four alternating cube corners and move both extra points toward the same corner. In the limit, all distances between different corner locations equal $\sqrt2$. Every tour makes at least four transitions between different locations, and a tour visiting the three coincident labels consecutively makes exactly four. Since the minimum of the finitely many tour costs is continuous in the labeled coordinates, the costs approach $4(\sqrt2)^3=8\sqrt2$.
