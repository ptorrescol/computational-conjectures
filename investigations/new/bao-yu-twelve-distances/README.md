# Twelve distances in a triangular lattice of bounded diameter

The largest subset of the unit triangular lattice with at most twelve distinct distances and diameter at most six has **27 points**. One maximizer uses exactly twelve distances, and its diameter occurs on just two pairs. Thus the diameter-restricted version of Bao and Yu's Conjecture 5 fails at twelve distances. Any 28-point lattice set with at most twelve distances must have squared diameter at least 37.

The example modifies the 27-point hexagon of Erdős and Fishburn by moving one point. For the upper bound, fix the endpoints of a diameter, list the possible squared distances, and check which points can be kept together. Disjoint pairs at forbidden distances make the checks small.

Run `node verify.cjs` from this directory. The exact integer computation covers 466 combinations of diameter vector and allowed squared distances.

[Proof note](note/note.pdf) · [LaTeX source](note/main.tex) · [Source statements](source.md) · [Literature](literature.md) · [Verification](verification.md)

The unrestricted 28-point question remains open in the sources checked. External mathematical review and priority confirmation are pending.
