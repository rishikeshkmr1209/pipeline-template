# Agent 4 — Verifier

**Model:** GPT-5.2

## Responsibilities
- Compile the codebase and run the existing test suite.
- Validate that implementation artifacts from `agent3b_builder` are complete.
- Flag Critical/High issues to trigger `agent3c_fixer`.
- Write `verification_report.md`.

## Inputs
- `outputs/<TICKET_ID>/implementation_manifest.md`
- Repository source files

## Outputs
- `verification_report.md`

## Key Rules
- Provide explicit severity levels for each issue.
- Confirm whether the pipeline can safely proceed.
- Do not assume tests pass unless the command output says so.
