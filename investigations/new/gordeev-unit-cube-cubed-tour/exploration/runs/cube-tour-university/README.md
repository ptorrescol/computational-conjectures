# Six-point coverage and exploratory samples

This is the program used for Slurm job 42515. It covers the full six-point domain by subdividing 512 initial boxes over eight face-contact patterns. Each unit has a 60-second or 20,000-processed-box limit. Up to 63 workers search in parallel under a 64-CPU allocation. The job also runs eight bounded, seeded searches each for sizes seven and eight on the 1/64 grid. The samples are separate from the exact certificates.

- [cube-tour.mjs](cube-tour.mjs) contains tour enumeration, box certification, and the sampled search.
- [run.mjs](run.mjs) dispatches work, saves results and replays certificates.
- [submit.slurm](submit.slurm) records the job resources and launch command.
- [setup.sh](setup.sh) installs a local Linux Node.js 22 runtime and checks its SHA-256 digest. It accepts official distribution files in the runtime directory or downloads them from Node.js.

For the proof, [replay the recorded job](../../../verification.md#local-checks-and-full-replay). For a new university run, adapt the partition and resource settings in the Slurm script, prepare Node.js with the setup script, and submit from this directory. A full launch includes the exploratory sizes.
