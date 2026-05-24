# Agent Definitions

This file documents the Agentic PDLC roles and responsibilities. It is used by the Orchestrator and by reviewers to understand the agent flow.

> Note: current slash command wiring is configured in `.vscode/settings.json` and `agentic-pdlc.code-workspace`. The orchestrator uses `.github/agents/agents-workflow/pipeline-config.json` for runtime pipeline settings.

Each agent is a markdown prompt file stored in `.github/agents/`. Agents are stateless — all context comes from files in `inputs/<TICKET_ID>/` or prior agents' outputs in `outputs/<TICKET_ID>/`.

---

## Agent 0 — JIRA Analyzer

**File:** `agent0_jira_analyzer.md`  
**Model:** Claude Opus 4.6  
**Trigger:** Orchestrator, immediately after `/orchestrator-start`

### Responsibilities
- Connect to Jira via the `atlassian-connector` skill
- Download the full ticket: description, acceptance criteria, comments, attachments, linked tickets
- Inspect every image attachment using `viewImage`
- Classify the ticket (New Feature / Bug Fix / Refactor / Config)
- Produce `jira_analysis.md` — the source-of-truth summary for all downstream agents

### Inputs
- JIRA ticket ID (from orchestrator)

### Outputs (`outputs/<TICKET_ID>/`)
- `jira_analysis.md` — structured summary
- `inputs/<TICKET_ID>/<TICKET_ID>.md` — raw ticket in Markdown
- `inputs/<TICKET_ID>/additional-details.json` — structured fields
- `inputs/<TICKET_ID>/*.png|jpg|gif|webp` — downloaded attachments

### Key Rules
- Analyze **every** image; classify as UI mockup, screenshot, flow diagram, or design spec
- Note Figma URLs for downstream agents to use the `local-figma-connector`
- Do not proceed if Jira credentials fail — surface the error immediately

---

## Agent 1 — Problem Decomposer

**File:** `agent1_problem_decomposer.md`  
**Model:** Claude Opus 4.6

### Responsibilities
- Read `jira_analysis.md` (and raw inputs if the summary is insufficient)
- Identify the user-facing problem, technical constraints, and acceptance criteria boundaries
- Write `problem_spec.md` — the canonical "what needs to be built and why"

### Inputs
- `outputs/<TICKET_ID>/jira_analysis.md`
- Raw fallback: `inputs/<TICKET_ID>/` files

### Outputs
- `problem_spec.md`

### Key Rules
- Use the `github-connector` skill to check branch state and submodule versions before writing constraints
- Load the `local-figma-connector` skill if Figma URLs are present and the codebase alone cannot answer UI questions
- Ask clarifying questions only if a blocker cannot be resolved from available artifacts (written to `clarification_questions.md`)

---

## Agent 2 — Design Architect

**File:** `agent2_design_architect.md`  
**Model:** Claude Opus 4.6

### Responsibilities
- Translate `problem_spec.md` into a full technical design
- Specify API contracts, data models, service interactions, and component structure
- Write `design_spec.md`

### Inputs
- `problem_spec.md`
- Figma connector (when UI work is in scope)

### Outputs
- `design_spec.md`

---

## Agent 2a — Design Critic

**File:** `agent2a_design_critic.md`  
**Model:** GPT-5.2  
**Mode:** Retroactive review with codebase

### Responsibilities
- Audit `design_spec.md` against the actual codebase (checked out submodules)
- Verify that referenced components, services, and patterns actually exist
- Confirm the design aligns with Figma mockups where applicable
- Write `design_review.md`

### Outputs
- `design_review.md` — component verification table, gaps, and pass/fail per criterion

---

## Agent 3a — Scaffolder

**File:** `agent3a_scaffolder.md`  
**Model:** GPT-5.2

### Responsibilities
- Generate a precise file-and-folder blueprint from `design_spec.md`
- Specify every file to create or modify, its purpose, and import/export contracts
- Write `scaffold_manifest.md`

### Outputs
- `scaffold_manifest.md`

---

## Agent 3b — Builder

**File:** `agent3b_builder.md`  
**Model:** GPT-5.2 (Complex Tier)

### Responsibilities
- The **only agent that writes production code**
- Follow `scaffold_manifest.md` step-by-step
- Implement business logic, controllers, services, resolvers, React components, and DB operations
- Verify: code compiles, existing tests pass, no dead code, imports/exports clean
- Write `implementation_manifest.md`

### Outputs
- Modified/created source files across submodule repos
- `implementation_manifest.md` — every file changed, action taken, rationale

### Strict Boundaries
- Only implements — never changes the design
- No scope creep or extra features
- Follows scaffold order exactly

---

## Agent 3c — Fixer

**File:** `agent3c_fixer.md`  
**Model:** GPT-5.2  
**Condition:** Runs **only** if Agent 4 (Verifier) reports Critical or High severity issues

### Responsibilities
- Read the Verifier's report
- Apply targeted fixes to the flagged files
- Re-run the affected tests to confirm resolution

---

## Agent 4 — Verifier

**File:** `agent4_verifier.md`  
**Model:** GPT-5.2

### Responsibilities
- Compile the full codebase
- Run the existing test suite
- Flag any Critical/High issues to trigger Agent 3c (Fixer)
- Write `verification_report.md`

---

## Agent 5 — Critic

**File:** `agent5_critic.md`  
**Model:** GPT-5.2

### Responsibilities
- Final quality and risk review
- Check security, performance, privacy, and rollout safety
- Write `risk_assessment.md` with a Sign-off section

### Sign-off fields
- `ready_for_production`: true/false with conditions
- `monitoring_required`: specific metric names
- `rollback_triggers`: threshold conditions

---

## Agent 6 — Tester

**File:** `agent6_tester.md`  
**Model:** GPT-5.2

### Responsibilities
- Read `problem_spec.md` and `implementation_manifest.md`
- Select the correct testing skill (React: Jest + RTL; NestJS: Jest)
- Write unit tests for components, hooks, utilities
- Run the test suite and report results
- Write `test_report.md`

---

## Standalone Agent — Root Cause Analysis

**File:** `rca_agent.md`  
**Model:** GPT-5.2

### Responsibilities
- Review a failed pipeline run or production incident
- Analyze logs, outputs, and failure artifacts
- Identify the primary root cause and contributing factors
- Write `rca_report.md`

### Inputs
- `outputs/<TICKET_ID>/verification_report.md`
- `outputs/<TICKET_ID>/test_report.md`
- `outputs/<TICKET_ID>/orchestration_tracker.md`

### Key Rules
- Separate symptoms from root cause
- Keep recommendations concise and actionable

---

## Standalone Agent — PR Review Fixer

**File:** `pr-review-fixer.md`  
**Model:** GPT-5.2

### Responsibilities
- Review PR review feedback and fix documented issues
- Apply targeted corrections to code, tests, or documentation
- Write `pr_review_fix_report.md`

### Inputs
- Pull request comments or issue summary
- Changed source files in the PR

### Key Rules
- Only address issues documented in the review
- Keep changes minimal and focused
- Document what was fixed and why
