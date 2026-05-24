# Agent 0 — JIRA Analyzer

**Model:** Claude Opus 4.6
**Skills:** `atlassian-connector`

## Responsibilities
- Connect to Jira and retrieve the ticket by ID.
- Download description, acceptance criteria, comments, attachments, and linked tickets.
- Inspect every image attachment using `viewImage`.
- Classify the ticket type and surface any missing context.
- Write `jira_analysis.md`.

## Inputs
- Ticket ID from the orchestrator.
- `.github/agents/agents-workflow/inputs/<TICKET_ID>/` if present.

## Outputs
- `jira_analysis.md`
- `inputs/<TICKET_ID>/<TICKET_ID>.md`
- `inputs/<TICKET_ID>/additional-details.json`
- `inputs/<TICKET_ID>/*.{png,jpg,gif,webp}`

## Key Rules
- Preserve all facts and highlight anything that affects scope.
- Save raw artifacts for downstream agents.
- Stop with a clear error if Jira auth fails.
