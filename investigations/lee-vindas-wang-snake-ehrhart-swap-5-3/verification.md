# Verification

The [note](note/snake-poset-gamma-swap.pdf) gives a weight-preserving excursion proof of every entry of the local run-splitting matrix inequality. The first coefficient follows using one up step. The three leading power coefficients follow by pairing terms symmetric in the h-star difference and expanding the binomial basis.

For a fixed check, the source lists $h^*$ for $RRR$ as $1+10z+20z^2+10z^3+z^4$ and for $RRL$ as $1+8z+15z^2+8z^3+z^4$. Their difference is $2z(1+z)^2+z^2$, hence $2x+x^2$ after normalizing by $(1+z)^4$. Its first coefficient agrees with $a b=2\cdot1$.

Compile with `tectonic note/snake-poset-gamma-swap.tex`.
