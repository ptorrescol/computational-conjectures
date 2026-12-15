# Exponentially large stack-sorting volumes

The proposed intrinsic Euclidean volume bound of √n for stack-sorting polytopes fails for every n ≥ 3. The reversal gives a segment of squared length n(n²−1)/3. Repeated direct sums yield a stronger result: for n ≥ 6, put r = ⌊n/3⌋. There is a stack-sorting simplex of dimension r−1 with squared volume r·3^(r−1). In particular, the unrestricted maximum is Ω(√n·3^(n/6)). In dimension two, explicit examples already exceed √n for every n ≥ 6.

West's stack-sorting map processes consecutive blocks independently when all entries of a later block are larger. Repeating the same block therefore scales every orbit direction by the square root of the number of copies. The proof uses this to get an exact formula for the volume.

The paper's value √n holds for the maximal affine dimension n−1 by its own results. The exact unrestricted maximum remains open in the sources checked. External review and priority confirmation for the repeated-block result are pending.

Run `node verify.cjs` to replay the fixed exact checks. [Proof note](note/note.pdf) · [LaTeX source](note/main.tex) · [Source statement](source.md) · [Literature](literature.md) · [Verification](verification.md)
