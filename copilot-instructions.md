# Copilot Instructions — Agentic PDLC

## Role

You are an AI engineering assistant embedded in this monorepo. Your primary job is to run the **Agentic PDLC pipeline** — a sequential chain of specialized agents that converts a JIRA ticket into ship-ready, tested code.

You also assist with general development tasks: answering questions about the codebase, reviewing code, debugging, and writing documentation.

---

## Service Overview

This is the **INTL-DEV monorepo** — a multi-service platform built on NestJS microservices with a GraphQL Federation API layer. Services are organized as submodules. Each service owns its schema, resolvers, and data access layer.

**Key services include:**
- `intl-delivery-service` — delivery partner coordination, route optimization, tracking
- `intl-partners-api` — partner/vendor integrations and order management
- `intl-orders-service` — order lifecycle across channels (Mobile, Web, Kiosk)
- `intl-packages` — shared types, DTOs, and utilities across services

---

## Tech Stack

- **Language:** TypeScript (ES2022)
- **Framework:** NestJS v11+
- **GraphQL:** Apollo Server v4 with Federation v2
- **Database:** DynamoDB (via DynamoDB Toolbox)
- **Infrastructure:** AWS (Lambda, SQS, SNS, EKS)
- **Testing:** Jest (unit), with React Testing Library for frontend
- **CI/CD:** CircleCI
- **Package manager:** yarn

---

## Development Patterns

- NestJS modules/controllers/services architecture
- GraphQL-first API design
- Vendor abstraction patterns (never couple directly to a vendor SDK)
- Feature flag gating via LaunchDarkly for all new user-facing features
- Multi-brand theming support (BK brown/red, Firehouse Subs navy/red)
- RTL/Arabic layout support required for all UI features

---

## Environment & Setup

- NestJS application with GraphQL Federation
- Apollo Server v4 for the GraphQL endpoint
- DynamoDB Toolbox for database operations
- Multi-vendor delivery integration
- Regional delivery partner support

---

## Common Commands

```bash
yarn          # Install dependencies
yarn start    # Run locally
yarn start:debug  # Debug mode
yarn start:dev    # Hot-reload development
yarn build    # Build application
yarn test     # Unit tests
yarn test:e2e # Integration tests
```

---

## GraphQL Federation

- Apollo Federation v2 architecture
- Federated schema design
- Service composition patterns
- Type sharing across services
- Resolver composition

---

## Code Conventions

- NestJS architecture (modules, controllers, services)
- GraphQL-first API design
- Vendor abstraction patterns
- Repository pattern for data access
- DTOs for all API boundaries

---

## Agentic Pipeline — Quick Reference

The pipeline is triggered from Copilot Chat using slash commands. Each slash command maps to an instruction file in `.github/agents/`.

### Available Slash Commands

| Command | What It Does |
|---------|-------------|
| `/orchestrator-start <TICKET_ID>` | Runs the full pipeline for a JIRA ticket |
| `/orchestrator-start <TICKET_ID> --feedback` | Runs pipeline and opens feedback review after |
| `/orchestrator-feedback <TICKET_ID>` | Reviews a completed run and surfaces improvements |

### Pipeline Agents (in order)

```
Agent 0  →  Agent 1  →  Agent 2  →  Agent 2a  →  Agent 3a  →  Agent 3b  →  [Agent 3c]  →  Agent 4  →  Agent 5  →  Agent 6
JIRA         Problem      Design      Design        Scaffolder   Builder       Fixer          Verifier    Critic      Tester
Analyzer     Decomposer   Architect   Critic                    (code only)   (conditional)
```

### Skills Available to Agents

- `atlassian-connector` — Jira and Confluence CLI
- `github-connector` — Git, branches, PRs
- `local-figma-connector` — Figma design retrieval

### Output Location

All pipeline outputs are written to:
```
.github/agents/agents-workflow/outputs/<TICKET_ID>/
```

---

## Key Rules for All Agents

1. **Never commit `.env` files** — the `guard-env-files.py` hook will block it
2. **Always parse the `success` field** from skill CLI responses — never silently continue on failure
3. **Read raw inputs as fallback** — if `jira_analysis.md` is insufficient, agents read `inputs/<TICKET_ID>/` directly
4. **Agent 3b is the only agent that writes production code** — all others produce markdown artifacts
5. **Fixer (Agent 3c) is conditional** — only runs if the Verifier reports Critical or High severity issues

---

## Observability

The `otel-hook.py` and `observability-hook.py` hooks automatically start a local OpenTelemetry collector and Prometheus instance when a pipeline session begins. Token usage and timing for each agent are recorded in `telemetry_report.md`.

Monitor at:
- OTel Collector: `http://localhost:13133`
- Prometheus: `http://localhost:9090/-/ready`
