# Counterexamples to the balanced double-star conjecture

Cruickshank, Dewar and Kitson conjectured that the maximum-norm algebraic connectivity of the complete graph on twice as many vertices as dimensions equals the Fiedler number of the balanced double star. This investigation **disproves the conjecture in every odd dimension from five onward**. It proves equality in dimension four and determines the exact optimum in dimension five. In dimension six, the optimum is at least the double-star value and strictly below 0.292.

The construction uses two cyclic families of integer points. Each edge is assigned to the coordinate in which its endpoints differ most. Every coordinate then gives the same spanning tree up to relabelling. An exact spectral comparison shows that this tree beats the double star. In dimensions four and five, a packing argument rules out the only remaining tree that could improve the respective upper bound.

Run `node verify.cjs` to replay the fixed integer placements and rational comparisons, including the complete twelve-vertex tree screen.

[Proof note](note/note.pdf) · [LaTeX source](note/main.tex) · [Source statement](source.md) · [Literature](literature.md) · [Verification](verification.md)

The exact optimum in dimensions six and above and the conjecture's status in even dimensions from six onward remain open in the sources checked. Priority confirmation and external mathematical review are pending.
