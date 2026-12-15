#!/bin/bash
#SBATCH --job-name=cube-tours
#SBATCH --partition=cpu
#SBATCH --nodes=1
#SBATCH --ntasks=1
#SBATCH --cpus-per-task=64
#SBATCH --mem=12G
#SBATCH --time=00:15:00
#SBATCH --output=cube-tours-%j.out

set -euo pipefail
cd "${SLURM_SUBMIT_DIR:?Submit from the extracted batch directory.}"

node_bin="$PWD/.node/bin/node"
if [[ ! -x "$node_bin" ]] || ! "$node_bin" -e 'process.exit(+process.versions.node.split(".")[0] < 18 ? 1 : 0)'; then
    echo "The compute node could not start $node_bin. Run bash setup.sh from this directory." >&2
    exit 2
fi
"$node_bin" --version

mkdir -p results
srun --ntasks=1 --cpus-per-task="${SLURM_CPUS_PER_TASK:?}" \
    "$node_bin" run.mjs --run "results/${SLURM_JOB_ID:?}"
