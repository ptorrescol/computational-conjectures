# Verification

The [proof](note/ordered-markov-collisions.pdf) gives the infinite family by exact polynomial identities. Run `node verify.cjs` to check the four bounded witnesses by substitution, replay the reduced Vieta words up to maximum 4181 for every parameter vector in $[0,12]^3$, and check the family formulas at $L=0,1,12$ and $100$. The family proof in the note covers all nonnegative $L$.

Theorem 3.2 gives generation from $(1,1,1)$. Consecutive repetitions of a flip cancel. Every reduced word strictly increases its maximum at each step, so the first node beyond the cap can be discarded together with its descendants. The enumeration is deterministic and covers 2,197 coefficient vectors and 40,684 visited triples. Of these, 9,710 are in the conjectured coordinate order. The four collisions have maxima 1849, 2209, 4096 and 4181. The minimum applies to the stated box.

Compile the note with `tectonic note/ordered-markov-collisions.tex`.
