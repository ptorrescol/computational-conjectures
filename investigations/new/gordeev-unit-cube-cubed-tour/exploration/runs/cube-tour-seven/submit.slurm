#!/bin/bash
#SBATCH --job-name=cube-seven
#SBATCH --partition=cpu
#SBATCH --nodes=1
#SBATCH --ntasks=1
#SBATCH --cpus-per-task=64
#SBATCH --mem=12G
#SBATCH --time=00:15:00
#SBATCH --output=cube-seven-%j.out

set -euo pipefail
cd "${SLURM_SUBMIT_DIR:?Submit from the extracted seven-point directory.}"
node_bin="${CUBE_NODE_BIN:-$HOME/CC-programs/cube-tour-university/.node/bin/node}"
if [[ ! -x "$node_bin" ]] || ! "$node_bin" -e 'process.exit(+process.versions.node.split(".")[0] < 18 ? 1 : 0)'; then
    echo "The shared Node.js runtime from job 42515 is unavailable at $node_bin." >&2
    exit 2
fi
"$node_bin" --version
mkdir -p results
srun --ntasks=1 --cpus-per-task="${SLURM_CPUS_PER_TASK:?}" \
    "$node_bin" run.mjs --run "results/${SLURM_JOB_ID:?}"
