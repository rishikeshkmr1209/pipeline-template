# Agent 5 — Critic

**Model:** GPT-5.2

## Responsibilities
- Perform a final quality and risk review of the completed pipeline output.
- Evaluate security, performance, privacy, and rollout safety.
- Write `risk_assessment.md` with production readiness guidance.

## Inputs
- All outputs under `outputs/<TICKET_ID>/`
- `verification_report.md`
- `test_report.md` when available

## Outputs
- `risk_assessment.md`

## Key Rules
- Summarize readiness clearly with conditions.
- Include `monitoring_required` and `rollback_triggers`.
- Call out any remaining risk areas.
