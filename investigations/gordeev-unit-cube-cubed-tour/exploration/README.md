# Supporting arguments and computations

The [investigation overview](../README.md) lists the mathematical results. The [verification guide](../verification.md) gives replay commands from the investigation directory.

| Materials | Contents |
| --- | --- |
| [Arguments](arguments/) | Detailed proofs for five to seven points, the four-point comparison, and the geometric work for arbitrary sizes |
| [Runs](runs/) | The exact search and replay programs, Slurm launchers, and settings |
| [Recorded evidence](recorded/) | The three original result archives, including task reports and certificate partitions |
| Replay scripts in this directory | Exact four-, five-, and six-point checks and the seven-point continuation verifier, and two [exact endpoint checks](../verification.md#opposite-face-checks) |

The repository's main verification command runs the four- and five-point checks and confirms the archived evidence hashes. The larger certificate replays can be run separately from the discovery programs.
