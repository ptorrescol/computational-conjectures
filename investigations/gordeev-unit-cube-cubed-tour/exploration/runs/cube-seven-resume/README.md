# Seven-point continuation and first-pass replay

This is the program used for Slurm job 42552. The frontier file ties its inputs to the 1,024 original report hashes. Preflight checks the interval partitions and accounts for all 462 pending boxes. Seventy-three qualify for the larger cluster lemma. The other 389 were resumed with up to 120 seconds or 32,768 processed boxes per root, using a 1/32 grid. The replay limit was 90 seconds per original report. The Slurm allocation was 64 CPUs, 12 GB of RAM and 20 minutes.

See [the seven-point proof](../../arguments/seven-point-proof.md) and [full replay instructions](../../../verification.md). The archived job reports show full first-pass replay and completion of the 389 remaining boxes.

For a new Slurm run from this directory, set CUBE_NODE_BIN to the absolute path to Node.js 22 or later and CUBE_PRIOR_RESULTS to the extracted results/42542 directory. The script retains the historical defaults. Adapt the partition and resource requests for your installation before submission.
