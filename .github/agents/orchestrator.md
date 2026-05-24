# Orchestrator Core Logic

This agent file contains the core orchestration guidance used by `/orchestrator-start` and `/orchestrator-feedback` flows.

## Purpose
- Load `pipeline-config.json` and determine the active agent sequence.
- Pass the ticket ID into the pipeline.
- Route outputs between agents and ensure the runtime data folder structure is respected.
- Handle conditional agents such as `agent3c_fixer`.

## Runtime Inputs
- `pipeline-config.json`
- `.github/copilot-instructions.md`
- `.github/agents/agents-workflow/inputs/<TICKET_ID>/`
- `.github/agents/agents-workflow/outputs/<TICKET_ID>/`

## Responsibilities
- Execute agents in the configured order.
- Skip disabled agents and honor pipeline presets.
- Persist agent outputs into `outputs/<TICKET_ID>/`.
- Collect a summary of execution status for the user.

## Key Rules
- Do not modify source code directly; delegate changes only to `agent3b_builder` and conditional fixer agents.
- Keep each agent's output file naming consistent with `pipeline-config.json`.
- Ensure the pipeline uses the correct skill sets as defined in the config.
