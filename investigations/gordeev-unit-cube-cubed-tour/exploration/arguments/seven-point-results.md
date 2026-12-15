# Seven-point results from job 42542

The continuation completed this frontier and replayed the original certificates in job 42552. See the [complete seven-point proof](seven-point-proof.md).

The [returned archive](../recorded/cube-seven-42542-results.tar.gz) contains all 1,024 work-unit reports, the manifest, summary, and final log. SHA-256 is bf8dc3df573c529211d1a08cb5bc7dae5367674e95ec3e55058abd14764066f1.

The launcher finished in 176.484 seconds. It reported 976 complete work units and 48 partial units, with 462 pending boxes, zero boxes at the grid limit, and no certified counterexample. Every partial unit was below the per-unit box-count cap. In this run the remaining branches were left by the time limit. The launcher reported 535,756 processed boxes, 10,748,660,125 corner evaluations, and 268,135 certified leaves.

A separate file audit checked consistency with the log, all 1,024 prefix partitions, and the dyadic volume of their pending branches. Those branches comprise 1.482356% of the sum of the eight normalized chart volumes, counting overlapping charts separately. The initial local audit replayed all 23,034 edge-envelope certificates and all 712 original tetrahedral certificates, along with three ordinary corner certificates per chart. Job 42552 subsequently replayed all original leaves, including the 244,389 ordinary corner certificates.

The highest sampled cost outside the original certified neighborhoods of radius \(1/16\) was about 10.329151665. I recomputed it by enumerating the 360 tours. Its points still form four clusters around the alternating corners, with cluster sizes \(1,1,2,3\) and maximum coordinate displacement \(1/8\). The observed cost is about 0.985 below \(8\sqrt2\). The sample gives no evidence of a separate near-extremal family. The sampled maximum gives no upper bound for the uninspected configurations.

## A larger analytic neighborhood

For seven distinct points, the [corner-cluster argument](small-case-comparison.md) works at coordinate radius \(r=1/4\) provided all four alternating-corner clusters are occupied.

Use the same random cyclic order of clusters and random order inside each cluster. Write \(A_i\) for the mean inward \(\ell_1\) displacement within cluster \(i\), \(A=\sum_i A_i\), and \(k_i\) for its size. On an edge between different clusters, let \(S\) be the sum of the two inward displacements and \(D\) the part in the two coordinates on which the corner centers differ. In each differing coordinate with deviations \(a,b\), the saving in squared separation is \(2(a+b)-(a+b)^2\ge(2-2r)(a+b)\). The cubed norm of the projection onto those two coordinates is bounded above by \(\sqrt2\) times its squared norm. The common coordinate adds at most \(rS\) to the squared norm. Since the derivative of \(t^{3/2}\) on \([0,3]\) is below 3, the edge cost is at most \(2\sqrt2-\sqrt2(2-2r)D+3rS\).

The expected inter-cluster sums of \(D\) and \(S\) are \(4A/3\) and \(2A\). At \(r=1/4\), the inter-cluster contribution is at most \(8\sqrt2-(2\sqrt2-3/2)A\). Each intra-cluster edge costs at most \(3r^2\) times the sum of the inward displacements of its endpoints. In a random linear order of \(k_i\) labels, each label has expected intra-cluster degree \(2(k_i-1)/k_i\). The expected intra-cluster total is therefore at most \(6r^2\sum_i(k_i-1)A_i\). All four clusters are occupied, so \(k_i\le4\) and this contribution is at most \((9/8)A\). The expected total is at most \(8\sqrt2-(2\sqrt2-21/8)A\). The coefficient is positive, and seven distinct points imply \(A>0\). At least one tour thus costs strictly below the threshold.

This larger neighborhood certifies **73 of the 462 pending boxes** from their bounds alone. Each has cluster sizes \(1,1,2,3\). The other 389 boxes were passed to the continuation, which finished their coverage and replayed the earlier certificates. See the [complete seven-point proof](seven-point-proof.md).
