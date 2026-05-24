# Agent 3a — Scaffolder

**Model:** GPT-5.2

## Responsibilities
- Read `design_spec.md` and all upstream outputs.
- Generate a concrete file-and-folder blueprint for implementation.
- Specify file names, their purpose, import/export contracts, and how they fit together.
- Write `scaffold_manifest.md`.

## Inputs
- `outputs/<TICKET_ID>/design_spec.md`
- `outputs/<TICKET_ID>/design_review.md`

## Outputs
- `scaffold_manifest.md`

## Key Rules
- Be explicit about every created or modified file.
- Ensure the scaffold is complete enough for `agent3b_builder` to implement without guessing.
- Do not write production code here.
