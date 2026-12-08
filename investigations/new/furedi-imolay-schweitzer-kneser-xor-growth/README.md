# Cubic clique growth in Kneser XOR-powers

For each fixed `k ≥ 4`, the clique numbers of the five- and six-fold XOR-powers of `KG(n,k)` grow as `Θ(n³)`. This refutes the quadratic prediction of Füredi, Imolay and Schweitzer's Conjecture 5. The construction also gives lower bounds that exceed the conjectured exponent for infinitely many other factor counts.

## Current verification status

Updated 2026-12-08.

**Correctness — Exact proof and executable checks.** The proof checks disjointness parity for all proper kernels of a binary linear map and uses the paper's Theorem 4 for the matching cubic upper bound. The verifier also constructs finite cliques for the basic and composed constructions. Independent mathematical review is pending. [Verification](verification.md).

**Originality — No earlier higher-power refutation located.** The literature check found the earlier XOR-product methods and a separate formal result about the two-factor claim. To my knowledge, the five-factor construction and its higher-power consequences are the first of this form. Priority remains subject to earlier work the search may have missed. [Literature](literature.md).

## Original claim

For each factor count `ell` and sufficiently large fixed `k`, Conjecture 5 predicts the exponent `floor(log2(ell+1))` as `n` tends to infinity. It is Conjecture 1.5 in the arXiv version. [Source and hypotheses](source.md).

## Finding and evidence

Five lists of binary forms encode a three-dimensional space. Distinct tuples are disjoint in an odd number of factors, giving cliques of size `q³` on ground sets of size `kq` for powers of two `q`. Fixed sets supply a sixth factor. The construction composes across independent blocks: `r` five-factor blocks and `s` singleton blocks give exponent `3r+s` using `6^r 2^s−1` factors whenever `k ≥ 4r+s`. [LaTeX source](note/main.tex) · [PDF note](note/note.pdf) · [Certificate](examples.json).

## Reproduce

Run `node verify.cjs` from this directory with Node.js 22 or newer. The check verifies the 15 proper kernels and all pairs of three explicit finite cliques. See the [verification record](verification.md) for the expected counts and note compilation commands.

## Publication and review

This repository records the proof and executable checks. Independent mathematical review is pending.
