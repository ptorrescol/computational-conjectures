# Cross-intersecting matchings of triples

The sharp value of `sum_i d_i(d_i−1)` at uniformity three is **24**, and the affine plane of order three is the only violation of the proposed bound **20**, up to relabeling of points in the union and classes.

**Prior example.** I found the configuration independently. I am not the first to give it: Aharoni, Berger, Guo and Kotlar published the affine-plane parallel classes as cross-intersecting matchings in 2025. The contribution here is the sharp upper bound and the classification of every violation. [Prior example and literature check](literature.md).

## Current verification status

Updated 2026-12-08.

**Correctness — Exact proof and executable checks.** The proof combines the source's ordering argument with the six transversals of a three-by-three grid. The verifier checks the affine-plane example, the ordering counts and the transversal parity calculation. Independent mathematical review is pending. [Verification](verification.md).

**Originality — Prior construction, separate extremal result.** I found no earlier proof of the sharp bound or uniqueness in the sources checked. The witness is credited to the earlier literature above. [Literature](literature.md).

## Original claim

The conjecture following Lemma 7 in the journal paper of Füredi, Imolay and Schweitzer sets the proposed bound to `C(2k,k)` for all uniformities `k`. [Source and hypotheses](source.md).

## Finding and evidence

Four classes of three lines give weight 24. With at most one class of size three, the weight is at most 20. With two such classes, all other triples lie in the same grid and split into two parity classes. The only way to exceed 20 is to take both parity classes in full, recovering the affine plane. [LaTeX source](note/main.tex) · [PDF note](note/note.pdf) · [Explicit example](examples.json).

## Reproduce

Run `node verify.cjs` from this directory with Node.js 22 or newer. See the [verification record](verification.md) for expected counts and note compilation commands.

## Publication and review

This repository records the earlier witness with attribution and the proof of sharpness and uniqueness. Independent mathematical review is pending.
