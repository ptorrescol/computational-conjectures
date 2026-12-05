# Understanding the five-point cube-tour proof

## What we are trying to bound

Pick any five distinct points in a cube of side length one. A tour chooses an order, visits each point once and returns to the start. Cube each of the five edge lengths before adding them. We want an upper bound on the cost of the cheapest tour, whatever the five points are.

The answer is \(8\sqrt2\) as a **supremum**. Every five-point set has a tour below this number, and we can get arbitrarily close to it. The original question asks for a bound uniform in the number of points. [Gordeev's Question 4.1](https://arxiv.org/html/2611.03403#S4)

## 1. Make the input harder

Suppose the smallest and largest \(x\)-coordinates are \(0.2\) and \(0.7\). The map \(x\mapsto(x-0.2)/0.5\) puts them at \(0\) and \(1\), doubling every horizontal separation. The same operation works on the other axes. Every edge length can only grow, so the visiting order of a sufficiently cheap tour for the stretched points also works for the original points. If an axis has zero range, its contribution to every squared distance was zero and we can introduce a range there freely.

## 2. Record which points touch opposite faces

Label the points \(0,1,2,3,4\). For each axis choose a label at coordinate \(0\) and one at coordinate \(1\). If the selected pairs are \(01,02,03\), the same point touches one face on each axis, while three different points touch the opposite faces. Draw a line between the two labels in each pair and the pattern is a three-edge star. These lines only record face contacts.

Swapping axes, flipping an axis or relabeling points keeps the tour problem the same. With those symmetries, the three pairs have seven possible patterns. For each pattern, six of the original 15 coordinates are fixed and nine are free. The nine coordinates together give a point in a nine-dimensional box. A corner of that box is one whole configuration of five labels.

## 3. Use a fixed bound on each box

Suppose \(P\) and \(Q\) are two configurations and you move every label halfway from its position in \(P\) to its position in \(Q\). For a **fixed visiting order**, convexity says the cost of this halfway tour is at most the average of its costs at \(P\) and \(Q\). The same inequality works with any fraction of the move. The edge vectors interpolate linearly, and the cube of the Euclidean norm is a convex function of an edge vector.

Every configuration in a box is a weighted average of the corners. A fixed tour that passes the bound at every corner therefore passes it throughout the box. We can also choose a fixed group of tours and use their mean cost. The mean is convex and, at any one configuration, the cheapest tour in the group costs at most the mean. This gives us the freedom to use different cheap tours within the same box.

**A box from the actual check.** Fix label \(0\) at \((0,0,0)\), label \(1\) at \((1,1,1)\), restrict labels \(2\) and \(3\) to \([0,1/2]^3\), and let label \(4\) range over the full cube. Among the 12 individual tours, the best worst-corner cost is about \(11.6913\), above \(8\sqrt2\approx11.3137\). The mean of the six tours containing edge \(14\) passes the bound at every corner. Its largest corner cost is about \(10.3923\). These decimals describe the example. The verifier certifies the bound with integer comparisons.

## 4. Check every box with exact bounds

For each starting box, try all 12 individual tours and the ten means associated with the ten possible edges. If all candidates fail, split the box in half and check both halves. This finishes with 792 certified boxes across the seven patterns.

Each tested coordinate is a multiple of \(1/4\). A squared edge length therefore has the form \(q/16\) with \(q\) an integer, and its cube-length cost is \(q\sqrt q/64\). The verifier keeps exact multiples of \(\sqrt2\) on the same side of the inequality. It bounds the remaining radicals by rounding in opposite directions, making the cost comparison harder to pass. In particular, a successful comparison certifies the true inequality.

## 5. Why the answer is strict and still sharp

On each box, a chosen tour cost or mean cost is strictly convex. Two different configurations in the box must change some tour edge vector. Otherwise the entire cycle would only have moved by a common translation, which is impossible because the face coordinates are fixed. Thus any configuration that is not itself a box corner has cost strictly below the bound for the chosen candidate. The verifier checks strictness directly at every corner where all five points are distinct.

For sharpness, start with the four alternating corners \(000,011,101,110\). Each pair is at distance \(\sqrt2\). Move a fifth point closer and closer to \(000\). In the limit a cheapest tour has one zero edge between the coincident labels and four edges of length \(\sqrt2\), for cost \(4(\sqrt2)^3=8\sqrt2\). The minimum of the twelve tour costs is continuous, so the limit is approached by genuine five-point sets. [Four-corner construction, §2.1](https://doi.org/10.1007/s00453-024-01257-w)

The [formal proof](five-point-proof.md) gives the arithmetic and coverage details. The [verifier](../verify-five-point.mjs) reproduces the finite check.
