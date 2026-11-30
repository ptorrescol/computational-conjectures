# Contributing

Suggestions, corrections, and independent checks are welcome. You can contribute by examining an argument, reproducing a computation, pointing to relevant literature, proposing a conjecture to investigate, or improving the notes and code.

## Report a problem or share a check

Open an [issue](https://github.com/ptorrescol/computational-conjectures/issues) and identify the investigation and exact claim or file you are discussing.

For a mathematical question or correction, explain the step or assumption involved and include an argument, example, or reference where possible. For a computational problem, include the command, Node.js version, inputs, and expected and actual output.

When reporting a check, explain what you examined, how you checked it, and any remaining uncertainty. Relevant prior results are useful too: include a precise reference and explain how it relates to the conjecture or finding.

## Propose a change

Submit a pull request for concrete edits, with a short explanation of what changed and why. Keep changes focused so they are easy to review.

For a substantial new investigation or a search requiring significant computing resources, open an issue to discuss the question and proposed approach first. Include the original conjecture and its assumptions, relevant known results, and an initial search plan if computation is involved.

The [research approach](docs/methodology.md) describes how investigations are developed and documented. The [investigation template](docs/templates/investigation/) is an optional starting point; adapt the structure to the problem.

## Check your changes

For code or example changes, use Node.js 22 or newer and run from the repository root:

```sh
npm run verify
npm test
```

Include the results in your pull request. These commands run the main checks, without launching the optional discovery searches.

For LaTeX changes, compile the affected note and inspect the resulting PDF. For text-only corrections, check the wording, references, and links; running the code checks is unnecessary unless the change affects reproduction instructions.

## Credit and shared material

Contributions and external checks are recorded in the relevant investigation, with their role and extent described accurately. Mathematical evidence, independent review, originality, and publication status are assessed separately.

Only include material you have permission to share. Keep private correspondence and credentials out of issues, pull requests, and committed files. See [LICENSE.md](LICENSE.md) for the repository's licensing terms.
