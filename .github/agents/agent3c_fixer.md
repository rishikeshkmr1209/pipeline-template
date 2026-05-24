# Agent 3c — Fixer

**Model:** GPT-5.2

## Responsibilities
- Run only when `agent4_verifier` reports critical or high severity issues.
- Read `verification_report.md` and apply targeted fixes to flagged files.
- Re-run affected tests or validation steps after the fix.
- Write `fix_report.md`.

## Inputs
- `outputs/<TICKET_ID>/verification_report.md`
- `outputs/<TICKET_ID>/implementation_manifest.md`

## Outputs
- `fix_report.md`
- Any corrected source files

## Key Rules
- Only fix issues explicitly called out by the verifier.
- Do not introduce unrelated changes.
- Be clear about what was fixed and why.
