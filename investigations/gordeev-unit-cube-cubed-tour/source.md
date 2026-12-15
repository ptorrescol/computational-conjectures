# Statement and interpretation

[Question 4.1 of the Sofia problem list](https://arxiv.org/html/2611.03403#S4) asks for the least universal upper bound on the minimum sum of cubed Euclidean tour-edge lengths for finite point sets in the three-dimensional unit cube. Alexey Gordeev asks whether the sharp bound is `8√2`.

## Conventions

- The points form a finite set in the closed cube `[0,1]^3`, so points on the boundary are allowed and the set has distinct elements.
- A tour visits each point once and includes the edge from the last point back to the first. Its cost is the sum of the **cubes** of the edge lengths. For two points the same edge contributes twice.
- The conjecture requires one upper bound valid at all cardinalities. The fixed-cardinality theorems here establish a strict inequality for five, six and seven distinct points, with the same supremum at all three sizes.
- Coincident labels occur in limiting configurations and at some corners of the certification boxes. They are used for coverage and sharpness arguments.

## Original conjecture and lower bound

Balogh, Clemen and Dumitrescu give the alternating-corner tetrahedral lower bound in [Theorem 1.3(i) and §2.1](https://arxiv.org/html/2310.02839#S2). In [Conjecture 5.5](https://arxiv.org/html/2310.02839#S5), they state the bound in cube-root normalization as `2^(7/6)`. Cubing gives Gordeev's `2^(7/2) = 8√2`. The [example data](examples.json) records the four corners, and [the verifier](verify.cjs) checks the squared distance between every pair.

See [literature and priority](literature.md) for related bounds and [verification](verification.md) for the scope of the exact computations.
