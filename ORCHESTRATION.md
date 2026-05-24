# Orchestration & Outputs

## Orchestrator

**File:** `.github/agents/orchestrator.md`  
**Triggered by:** `/orchestrator-start <TICKET_ID> [flags]`

The orchestrator is the entry point. It does not implement features itself — it sequences agents, passes context between them, and writes the `orchestration_tracker.md`.

### What the Orchestrator Does

1. Reads `pipeline-config.json` to determine which agents to include and which models to use
2. Classifies the ticket type to select the appropriate pipeline (full vs. abbreviated)
3. Runs agents in order, passing the output directory as shared context
4. Evaluates gate conditions (e.g., whether Agent 3c/Fixer should run)
5. Writes the `orchestration_tracker.md` at the end of the run

### pipeline-config.json

```json
{
  "default_model": "claude-opus-4-6",
  "gate_mode": "Auto",
  "agents": {
    "agent0": { "included": true, "model": "claude-opus-4-6" },
    "agent1": { "included": true, "model": "claude-opus-4-6" },
    "agent2": { "included": true, "model": "claude-opus-4-6" },
    "agent2a": { "included": true, "model": "gpt-5.2" },
    "agent3a": { "included": true, "model": "gpt-5.2" },
    "agent3b": { "included": true, "model": "gpt-5.2" },
    "agent3c": { "included": "conditional", "model": "gpt-5.2", "condition": "verifier_critical_high" },
    "agent4": { "included": true, "model": "gpt-5.2" },
    "agent5": { "included": true, "model": "gpt-5.2" },
    "agent6": { "included": true, "model": "gpt-5.2" }
  }
}
```

---

## Output Artifacts

Every pipeline run produces a structured folder under `.github/agents/agents-workflow/outputs/<TICKET_ID>/`:

| File | Produced By | Purpose |
|------|-------------|---------|
| `jira_analysis.md` | Agent 0 | Ticket classification + structured summary |
| `clarification_questions.md` | Agent 1 | Blockers requiring human input (if any) |
| `problem_spec.md` | Agent 1 | What to build and why |
| `design_spec.md` | Agent 2 | Full technical design |
| `design_review.md` | Agent 2a | Codebase vs. design audit |
| `scaffold_manifest.md` | Agent 3a | File blueprint |
| `implementation_manifest.md` | Agent 3b | Every file changed + rationale |
| `verification_report.md` | Agent 4 | Compile + test results |
| `risk_assessment.md` | Agent 5 | Security, perf, privacy, sign-off |
| `test_report.md` | Agent 6 | Test coverage + pass/fail |
| `orchestration_tracker.md` | Orchestrator | Full execution log + pipeline metadata |
| `checkpoint.md` | Orchestrator | Resume point if pipeline is interrupted |
| `pipeline_selection.md` | Orchestrator | Which agents ran and why |
| `telemetry_report.md` | otel-hook | Token usage + timing per agent |

---

## orchestration_tracker.md Structure

```markdown
# Orchestration Tracker

- **Feature ID:** TRX-7712
- **JIRA Ticket:** TRX-7712
- **Started At:** 2026-05-08T13:13:12Z
- **Model Strategy:** Config-driven (see pipeline_selection.md)
- **Pipeline Selection:** `pipeline_selection.md` — Status: approved
- **Gate Mode:** Auto
- **Status:** completed

## JIRA Classification
| Dimension         | Value                                        | Confidence |
|-------------------|----------------------------------------------|------------|
| Implementation Type | New Feature                                | High       |
| Complexity        | Medium                                       | High       |
| Affected Domains  | Partners & Integrations, Orders & Checkout   | —          |

## Selected Pipeline
| Agent              | Included | Model          | Reason         |
|--------------------|----------|----------------|----------------|
| Agent 0 — JIRA Analyzer    | ✅ | Claude Opus 4.6 | —   |
| Agent 3c — Fixer   | Conditional | GPT-5.2    | Runs only if Verifier reports Critical/High |

## Execution Log
| # | Agent | Model Used | Started At | Completed At | Duration | Prompt Tokens | Completion Tokens | Total Tokens | Status | Notes |
```

---

## Feedback Loop

```bash
# After a pipeline run, trigger a feedback review
/orchestrator-feedback TRX-7712
```

The feedback command reviews the run, surfaces lessons learned, and optionally updates agent prompt files with improvements.
