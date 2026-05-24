# Agentic PDLC — GitHub Copilot Implementation Guide

## Overview

This repository documents a fully agentic **Product Development Lifecycle (PDLC)** powered by GitHub Copilot and Claude. The system converts a JIRA ticket into ship-ready, tested code through a sequential pipeline of specialized AI agents — each with a defined role, bounded scope, and handoff contract.

**What this covers:**
- The agent pipeline and each agent's responsibility
- Skills (reusable CLI tools agents invoke)
- Hooks (lifecycle automation around the pipeline)
- Inputs/outputs at every stage
- How to trigger and monitor a run

---

## Quick Start

```bash
# Trigger a full pipeline run from GitHub Copilot Chat
/orchestrator-start TRX-7712

# Trigger with optional flags
/orchestrator-start TRX-7712 --feedback
```

The orchestrator reads `pipeline-config.json`, selects the appropriate agent pipeline for the ticket type, and runs each agent in sequence.

---

## Repository Structure

```
.github/
  agents/
    agents-workflow/
      inputs/          # Raw JIRA artifacts per ticket (auto-populated by Agent 0)
      outputs/         # All agent outputs per ticket
      pipeline-config.json
    agent0_jira_analyzer.md
    agent1_problem_decomposer.md
    agent2_design_architect.md
    agent2a_design_critic.md
    agent3a_scaffolder.md
    agent3b_builder.md
    agent3c_fixer.md
    agent4_verifier.md
    agent5_critic.md
    agent6_tester.md
    orchestrator.md
  skills/
    atlassian-connector/   # Jira + Confluence CLI
    github-connector/      # Git/PR CLI
    local-figma-connector/ # Figma design retrieval
  hooks/
    observability-hook.py  # Starts/stops otel + prometheus
    otel-hook.py           # Token + timing telemetry per agent
    guard-env-files.py     # Prevents .env commits
    eslint-on-save.py      # Lint on save
```

---

## Pipeline at a Glance

| Step | Agent | Model | Role |
|------|-------|-------|------|
| 0 | JIRA Analyzer | Claude Opus 4.6 | Fetch ticket, classify, summarize |
| 1 | Problem Decomposer | Claude Opus 4.6 | Break requirements into problems |
| 2 | Design Architect | Claude Opus 4.6 | Produce design spec |
| 2a | Design Critic | GPT-5.2 | Review design for gaps |
| 3a | Scaffolder | GPT-5.2 | Generate file/folder blueprint |
| 3b | Builder | GPT-5.2 | Write production code |
| 3c | Fixer | GPT-5.2 | Conditional — runs if Verifier flags Critical |
| 4 | Verifier | GPT-5.2 | Compile check + test pass |
| 5 | Critic | GPT-5.2 | Final quality review |
| 6 | Tester | GPT-5.2 | Write and run unit tests |

See [`pipeline-config.json`](.github/agents/agents-workflow/pipeline-config.json) for model overrides and gate modes.
