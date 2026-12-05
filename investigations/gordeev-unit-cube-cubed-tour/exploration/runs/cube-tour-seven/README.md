# Seven-point first pass

This is the exact box-search program used for Slurm job 42542. It starts with 128 boxes for each of the eight face-contact patterns, makes longest-side bisections on a 1/16 grid and certifies boxes with individual tours, averages, edge envelopes, or a tetrahedral-cluster lemma.

The saved run used 63 workers out of 64 CPUs, a 40-second or 8,192-box limit per work unit, and a 12-minute dispatch cap. It returned 1,024 work-unit reports, of which 976 had complete coverage. Job 42552 handled the remaining boxes and replayed the full first pass. See [the recorded results](../../arguments/seven-point-results.md) and [full replay instructions](../../../verification.md).

For a new run, adapt the Slurm partition and resource settings, install Node.js 22 or later, and submit from this directory. The script defaults to the historical shared Node installation. Set the environment variable CUBE_NODE_BIN to use a different absolute Node path. The output folder contains the manifest, summary, and one report per work unit.
