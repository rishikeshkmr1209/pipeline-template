# Agentic PDLC Workflow

This directory contains the runtime data for the Agentic Product Development Lifecycle pipeline.

## Structure

- **`inputs/<TICKET_ID>/`** — Raw JIRA artifacts (auto-populated by Agent 0)
  - `<TICKET_ID>.md` — Full ticket in Markdown
  - `additional-details.json` — Structured fields
  - Image attachments (`*.png`, `*.jpg`, `*.gif`, `*.webp`)
  - Confluence pages (`confluence-<id>.json`)

- **`outputs/<TICKET_ID>/`** — All agent outputs per ticket
  - `jira_analysis.md` — Agent 0 output
  - `problem_spec.md` — Agent 1 output
  - `design_spec.md` — Agent 2 output
  - `design_review.md` — Agent 2a output
  - `scaffold_manifest.md` — Agent 3a output
  - `implementation_manifest.md` — Agent 3b output
  - `verification_report.md` — Agent 4 output
  - `risk_assessment.md` — Agent 5 output
  - `test_report.md` — Agent 6 output
  - `orchestration_tracker.md` — Full execution log
  - `checkpoint.md` — Resume point
  - `pipeline_selection.md` — Which pipeline ran + rationale
  - `telemetry_report.md` — Token usage + timing

- **`pipeline-config.json`** — Agent configuration, model assignments, gate conditions

## Triggering a Pipeline Run

From GitHub Copilot Chat:
```
/orchestrator-start TRX-7712
```

With feedback review:
```
/orchestrator-start TRX-7712 --feedback
```

## Monitoring a Run

Watch the `outputs/<TICKET_ID>/` folder populate in real time as each agent completes. Check `orchestration_tracker.md` for execution log and timings.
