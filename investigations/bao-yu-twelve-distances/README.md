# Twelve distances in a triangular lattice of bounded diameter

The largest subset of the unit triangular lattice with at most twelve distinct distances and diameter at most six has **27 points**. One maximizer uses exactly twelve distances, and its diameter occurs on just two pairs. Thus the diameter-restricted version of Bao and Yu's Conjecture 5 fails at twelve distances.

Going further, a divisibility lemma shows that a 28-point set with at most twelve distances needs a squared distance divisible by 27, along with ten similar conditions. With this filter, a longer search finds **no 28-point set of diameter at most fourteen**. A 28-point example would need squared diameter at least 199.

The example modifies the 27-point hexagon of Erdős and Fishburn by moving one point. For the upper bounds, fix the endpoints of a diameter, list the possible squared distances, and check which points can be kept together. Disjoint pairs at forbidden distances keep the checks small.

Run `node verify.cjs` from this directory. It does four things:

- replays the diameter-six proof (466 cases, exact integers)
- checks the divisibility table
- checks that the search logs in `logs/` cover every diameter direction through squared diameter 196 with no set found
- checks the 16-point family described in [diameter.md](diameter.md)

`search.rs` is the search program behind the logs. Build it with `rustc -O search.rs` and run `search 28 1 196 1 <threads>`. Diameters up to 13 took about 22 minutes on a laptop, and diameter 14 took under 8 minutes on 64 cores of a university cluster.

[Proof note](note/note.pdf) · [LaTeX source](note/main.tex) · [Diameter bound](diameter.md) · [Source statements](source.md) · [Literature](literature.md) · [Verification](verification.md)

Ahmed and Snevily reported an exhaustive search in 2013 whose region contains every set of diameter at most six, so the bound of 27 in this range is not new. This investigation adds:

- a proof with code that can be rerun
- the 27-point example with two diameter pairs, which I have not found in earlier work
- the divisibility lemma
- the search up to diameter fourteen

The unrestricted 28-point question remains open. [diameter.md](diameter.md) proves a partial diameter bound and explains what is missing. The authors replied to my first note and were positive about it. External review of the proofs is pending.
