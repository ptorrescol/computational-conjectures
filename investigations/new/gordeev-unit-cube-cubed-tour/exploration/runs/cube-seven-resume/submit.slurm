#!/bin/bash
#SBATCH --job-name=cube-seven-resume
#SBATCH --partition=cpu
#SBATCH --nodes=1
#SBATCH --ntasks=1
#SBATCH --cpus-per-task=64
#SBATCH --mem=12G
#SBATCH --time=00:20:00
#SBATCH --output=cube-seven-resume-%j.out

set -euo pipefail
cd "${SLURM_SUBMIT_DIR:?Submit from the extracted continuation directory.}"
node_bin="${CUBE_NODE_BIN:-$HOME/CC-programs/cube-tour-university/.node/bin/node}"
previous="${CUBE_PRIOR_RESULTS:-$HOME/CC-programs/cube-tour-seven/results/42542}"
if [[ ! -x "$node_bin" || ! -r "$previous/summary.json" ]]; then
    echo "The shared Node.js runtime or results from job 42542 are missing. See README.md." >&2
    exit 2
fi
"$node_bin" --version
mkdir -p results
srun --ntasks=1 --cpus-per-task="${SLURM_CPUS_PER_TASK:?}" \
    "$node_bin" run.mjs --run "results/${SLURM_JOB_ID:?}" "$previous"
