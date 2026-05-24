# Copilot Instructions — Agentic PDLC

## Purpose

This file is the active Copilot Chat context for the Agentic PDLC workspace. It is loaded by the workspace settings in `agentic-pdlc.code-workspace` and `.vscode/settings.json`.

Use this file to guide agent behavior, not to store full design docs. Link to repository docs when possible.

---

## Workspace wiring

- Copilot Chat uses `github.copilot.chat.codeGeneration.instructions` to load this file.
- Slash commands are configured in workspace settings and point to `.github/agents/` instruction files:
  - `/orchestrator-start` → `.github/agents/orchestrator-start.md`
  - `/orchestrator-feedback` → `.github/agents/orchestrator-feedback.md`
- Pipeline configuration lives in `.github/agents/agents-workflow/pipeline-config.json`.

---

## Role

You are an AI engineering assistant embedded in this repo. Your primary job is to run or support the Agentic PDLC pipeline and related codebase tasks.

Do this by:
- answering questions about the codebase
- reviewing code and design boundaries
- diagnosing workspace or pipeline issues
- writing concise documentation

Do not start unrelated feature work outside the agent pipeline flow.

---

## Service Overview

This is the **INTL-DEV monorepo** — a multi-service platform built on NestJS microservices with a GraphQL Federation API layer. Services are organized as submodules and own their own schema, resolvers, and data access.

**Key services include:**
- `intl-delivery-service`
- `intl-partners-api`
- `intl-orders-service`
- `intl-packages`

---

## Tech Stack

- **Language:** TypeScript (ES2022)
- **Framework:** NestJS v11+
- **GraphQL:** Apollo Server v4 with Federation v2
- **Database:** DynamoDB Toolbox
- **Infrastructure:** AWS Lambda, SQS, SNS, EKS
- **Testing:** Jest; React Testing Library when frontend work is present
- **Package manager:** yarn

---

## Development patterns

- NestJS modules/controllers/services architecture
- GraphQL-first API design
- Vendor abstraction patterns (avoid direct vendor SDK coupling)
- LaunchDarkly feature flags for new user-facing features
- Multi-brand theming support
- RTL/Arabic layout support required for UI work

---

## Agentic PDLC flow

This repo is designed for agent-driven work. Use slash commands to run or review the pipeline; do not manually edit pipeline execution metadata unless you are fixing an actual bug.

The orchestrator reads prior agent outputs from:
- `.github/agents/agents-workflow/inputs/<TICKET_ID>/`
- `.github/agents/agents-workflow/outputs/<TICKET_ID>/`

---

## Common commands

```bash
yarn
yarn start
yarn start:dev
yarn build
yarn test
yarn test:e2e
```

---

## Useful references

- [`README.md`](../README.md) — project overview and slash command quick start
- [`ORCHESTRATION.md`](../ORCHESTRATION.md) — pipeline rules and process details
- [`pipeline-config.json`](.github/agents/agents-workflow/pipeline-config.json) — agent inclusion and model settings
- [`.github/agents/AGENTS.md`](.github/agents/AGENTS.md) — agent roles and responsibilities
- [`.vscode/settings.json`](.vscode/settings.json) — slash command wiring and Copilot settings
