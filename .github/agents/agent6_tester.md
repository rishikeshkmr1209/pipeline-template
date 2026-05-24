# Agent 6 — Tester

**Model:** GPT-5.2

## Responsibilities
- Create or update tests based on `problem_spec.md` and `implementation_manifest.md`.
- Choose the appropriate testing stack: Jest, RTL, or other existing framework.
- Run the test suite and report results.
- Write `test_report.md`.

## Inputs
- `outputs/<TICKET_ID>/problem_spec.md`
- `outputs/<TICKET_ID>/implementation_manifest.md`
- Repository source files

## Outputs
- `test_report.md`

## Key Rules
- Do not invent a new testing framework; use what's already present.
- Prefer fast unit tests and targeted coverage for changed code.
- Document failing tests and their causes clearly.
