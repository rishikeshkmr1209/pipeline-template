# System Hierarchy & How to Run

This document explains the full structure of the Agentic PDLC system — what each layer does, how the pieces connect, and exactly how to run the pipeline from GitHub Copilot Chat.

---

## Full File Hierarchy

```
intl-dev/                                        ← Monorepo root
│
├── .github/
│   │
│   ├── copilot-instructions.md                  ← [LAYER 1] Global context — always loaded by Copilot
│   │
│   ├── agents/                                  ← [LAYER 2] Agent instruction files (prompt files)
│   │   ├── orchestrator-start.md                ← Slash command: /orchestrator-start
│   │   ├── orchestrator-feedback.md             ← Slash command: /orchestrator-feedback
│   │   ├── orchestrator.md                      ← Core orchestration logic (shared)
│   │   ├── agent0_jira_analyzer.md
│   │   ├── agent1_problem_decomposer.md
│   │   ├── agent2_design_architect.md
│   │   ├── agent2a_design_critic.md
│   │   ├── agent3a_scaffolder.md
│   │   ├── agent3b_builder.md
│   │   ├── agent3c_fixer.md
│   │   ├── agent4_verifier.md
│   │   ├── agent5_critic.md
│   │   ├── agent6_tester.md
│   │   ├── rca_agent.md                         ← Root cause analysis (standalone)
│   │   ├── pr-review-fixer.md                   ← PR review automation (standalone)
│   │   │
│   │   └── agents-workflow/                     ← [LAYER 3] Runtime data (generated during runs)
│   │       ├── pipeline-config.json             ← Agent config, models, gate conditions
│   │       ├── readme.md
│   │       ├── inputs/                          ← Raw JIRA artifacts (auto-populated by Agent 0)
│   │       │   ├── TRX-7712/
│   │       │   │   ├── TRX-7712.md              ← Full ticket in Markdown
│   │       │   │   ├── additional-details.json  ← Structured fields
│   │       │   │   ├── image-*.png              ← Downloaded attachments
│   │       │   │   └── confluence-<id>.json     ← Confluence pages (if referenced)
│   │       │   └── TRX-8045/
│   │       └── outputs/                         ← Agent outputs per ticket
│   │           ├── TRX-7712/
│   │           │   ├── jira_analysis.md         ← Agent 0 output
│   │           │   ├── clarification_questions.md
│   │           │   ├── problem_spec.md          ← Agent 1 output
│   │           │   ├── design_spec.md           ← Agent 2 output
│   │           │   ├── design_review.md         ← Agent 2a output
│   │           │   ├── scaffold_manifest.md     ← Agent 3a output
│   │           │   ├── implementation_manifest.md ← Agent 3b output
│   │           │   ├── verification_report.md   ← Agent 4 output
│   │           │   ├── risk_assessment.md       ← Agent 5 output
│   │           │   ├── test_report.md           ← Agent 6 output
│   │           │   ├── orchestration_tracker.md ← Full execution log
│   │           │   ├── checkpoint.md            ← Resume point
│   │           │   ├── pipeline_selection.md    ← Which pipeline ran + rationale
│   │           │   └── telemetry_report.md      ← Token usage + timing
│   │           └── TRX-8045/
│   │
│   ├── skills/                                  ← [LAYER 4] Reusable CLI tools agents call
│   │   ├── atlassian-connector/                 ← Jira + Confluence
│   │   │   ├── index.js
│   │   │   ├── confluence.js
│   │   │   ├── config.js
│   │   │   ├── .env                             ← Encrypted (dotenvx)
│   │   │   ├── README.md
│   │   │   └── SKILL.md                         ← Agent-facing documentation
│   │   ├── github-connector/                    ← Git, branches, PRs
│   │   │   ├── index.js
│   │   │   ├── git.js
│   │   │   ├── .env                             ← Encrypted (dotenvx)
│   │   │   ├── README.md
│   │   │   └── SKILL.md
│   │   └── local-figma-connector/               ← Figma design retrieval
│   │       ├── index.js
│   │       ├── README.md
│   │       └── SKILL.md
│   │
│   ├── hooks/                                   ← [LAYER 5] Lifecycle automation
│   │   ├── hooks.json                           ← Hook event → script mapping
│   │   ├── observability-hook.py                ← SessionStart/Stop: otel + prometheus
│   │   ├── otel-hook.py                         ← Per-agent: token + timing telemetry
│   │   ├── guard-env-files.py                   ← PreCommit: block .env commits
│   │   ├── eslint-on-save.py                    ← FileSave: lint .ts/.tsx files
│   │   └── session-learnings-check.py           ← SessionStop: save lessons learned
│   │
│   ├── docs/                                    ← Documentation and presentations
│   ├── instructions/                            ← Additional Copilot instruction fragments
│   └── workflows/                               ← CI/CD workflow files (CircleCI)
│
├── .vscode/
│   ├── settings.json                            ← Copilot agent mode + slash command wiring
│   └── extensions.json                          ← Recommended extensions
│
├── observability/                               ← Local telemetry stack
│   ├── otel-collector-config.yaml
│   ├── prometheus/
│   │   └── prometheus.yaml
│   ├── .pids/                                   ← Process IDs for running services
│   ├── .logs/                                   ← Log files
│   └── .bin/                                    ← Binaries
│
├── prompts/                                     ← Reusable prompt fragments
├── tools/                                       ← Shared CLI tools
├── docs/                                        ← Project-level documentation
│
└── [service submodules]                         ← Each is a separate git submodule
    ├── intl-delivery-service/
    ├── intl-partners-api/
    ├── intl-orders-service/
    ├── intl-packages/
    └── ... (30+ services)
```

---

## Layer Responsibilities

| Layer | Location | Purpose | Who Uses It |
|-------|----------|---------|-------------|
| 1 — Global Context | `.github/copilot-instructions.md` | Service overview, tech stack, conventions | Copilot loads this at every session start |
| 2 — Agents | `.github/agents/*.md` | Prompt files that define each agent's behavior | Copilot Chat executes these |
| 3 — Runtime Data | `.github/agents/agents-workflow/` | Inputs (JIRA artifacts) and outputs (agent results) | Agents read/write here |
| 4 — Skills | `.github/skills/*/` | CLI tools for Jira, GitHub, Figma | Agents invoke these as subprocesses |
| 5 — Hooks | `.github/hooks/` | Lifecycle automation (telemetry, guards, lint) | VS Code / Claude Code fires these |

---

## How to Run the Pipeline in GitHub Copilot

### Prerequisites

1. VS Code with **GitHub Copilot** and **GitHub Copilot Chat** installed
2. Skills configured (see `SETUP.md`)
3. Copilot agent mode enabled (set in `.vscode/settings.json`)

---

### Step 1 — Open Copilot Chat

In VS Code, open the Copilot Chat panel:
- **Keyboard:** `⌃⌘I` (Mac) / `Ctrl+Alt+I` (Windows/Linux)
- **Menu:** View → Copilot Chat

---

### Step 2 — Type a Slash Command

In the chat input box, type one of these commands:

#### Start a full pipeline run
```
/orchestrator-start TRX-7712
```

#### Start with feedback review after completion
```
/orchestrator-start TRX-7712 --feedback
```

#### Review a completed run
```
/orchestrator-feedback TRX-7712
```

> **Important:** The `/` prefix is what makes these slash commands. Copilot Chat recognizes them and routes to the correct agent instruction file automatically.

---

### Step 3 — Watch the Pipeline Run

Copilot Chat will show each agent's progress in sequence. In your VS Code file explorer, you'll see files appearing in:

```
.github/agents/agents-workflow/outputs/TRX-7712/
```

You can open any output file while the pipeline is running — agents read from prior outputs, not from memory, so files are safe to inspect mid-run.

---

### Step 4 — Review Results

When the pipeline finishes, Copilot Chat displays a summary. The key files to review:

| File | What to Check |
|------|--------------|
| `orchestration_tracker.md` | Full execution log, token counts, timing |
| `implementation_manifest.md` | Every file created or modified, with rationale |
| `risk_assessment.md` | Sign-off status, monitoring requirements, rollback triggers |
| `test_report.md` | Test results — all passing before merging |
| `verification_report.md` | Compilation status and any flagged issues |

---

## Trigger Map — Command to Agent File

```
User types in Copilot Chat          Copilot routes to               Agent reads context from
─────────────────────────────────── ────────────────────────────    ────────────────────────────────────────────
/orchestrator-start TRX-7712    →   orchestrator-start.md       →   pipeline-config.json
                                                                     copilot-instructions.md
                                                                     agents-workflow/inputs/TRX-7712/
                                        ↓ calls each agent ↓
                                    agent0_jira_analyzer.md      →   atlassian-connector (skill)
                                    agent1_problem_decomposer.md →   jira_analysis.md (prior output)
                                    agent2_design_architect.md   →   problem_spec.md
                                    agent2a_design_critic.md     →   design_spec.md + codebase
                                    agent3a_scaffolder.md        →   design_spec.md + design_review.md
                                    agent3b_builder.md           →   scaffold_manifest.md → writes code
                                    agent4_verifier.md           →   implementation_manifest.md
                                    [agent3c_fixer.md]           →   verification_report.md (conditional)
                                    agent5_critic.md             →   all outputs
                                    agent6_tester.md             →   problem_spec.md + implementation_manifest.md

/orchestrator-feedback TRX-7712 →   orchestrator-feedback.md    →   all outputs/<TICKET_ID>/ files
```

---

## Running Individual Agents (Advanced)

If you need to re-run a single agent without the full pipeline (e.g., after manually editing a design spec):

```
@workspace Run the instructions in .github/agents/agent3b_builder.md for ticket TRX-7712
```

Or reference the agent file directly in Copilot Chat using `#`:
```
#agent3b_builder.md Build the implementation for TRX-7712 using the existing scaffold_manifest.md
```

---

## Troubleshooting Slash Commands

| Problem | Cause | Fix |
|---------|-------|-----|
| `/orchestrator-start` not recognized | Slash command not registered | Check `.vscode/settings.json` has the `slashCommands` block |
| Command runs but does nothing | Agent mode not enabled | Set `github.copilot.chat.agent.enabled: true` in settings |
| Skills fail with auth error | `.env` not configured | Run `node index.js --command=test-connection` in the skill directory |
| Outputs folder not created | Agent 0 failed | Check Copilot Chat for the error — usually a Jira credential issue |
| Agent 3c not running despite errors | Gate mode set to `Never` | Check `pipeline-config.json` gate_mode field |
