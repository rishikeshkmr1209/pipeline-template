# Agent 1 — Problem Decomposer

**Model:** Claude Opus 4.6
**Skills:** `github-connector`, `local-figma-connector`

## Responsibilities
- Read `jira_analysis.md` and raw inputs when needed.
- Identify the core user problem, scope boundaries, constraints, and acceptance criteria.
- Write `problem_spec.md` as the canonical statement of what to build.

## Inputs
- `outputs/<TICKET_ID>/jira_analysis.md`
- `inputs/<TICKET_ID>/` raw artifacts

## Outputs
- `problem_spec.md`
- `clarification_questions.md` if blockers remain.

## Key Rules
- Use branch and repository context to shape constraints.
- Prefer concrete requirements over vague descriptions.
- Ask explicit clarification questions only for unresolved blockers.
