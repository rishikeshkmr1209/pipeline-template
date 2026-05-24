# Setup & Onboarding

## Prerequisites

- VS Code with the **Claude Code** extension installed
- Node.js 18+ (for skills CLI tools)
- Python 3.10+ (for hooks)
- Access to: Jira (Atlassian), GitHub, Figma (optional)
- AWS credentials configured if your services deploy to AWS

---

## 1. Clone and Initialize

```bash
git clone <your-monorepo-url>
cd intl-dev

# Initialize submodules
git submodule update --init --recursive
```

---

## 2. Configure Skills

### Atlassian Connector
```bash
cd .github/skills/atlassian-connector
npm install
cp .env.example .env
# Edit .env with your JIRA_URL, JIRA_EMAIL, JIRA_API_TOKEN, CONFLUENCE_URL
node index.js --command=test-connection
```

### GitHub Connector
```bash
cd .github/skills/github-connector
npm install
npx dotenvx set GITHUB_TOKEN "ghp_your_personal_access_token"
npx dotenvx set MONOREPO_ROOT "/path/to/intl-dev"
npx dotenvx set GITHUB_ORG "your-org"
node index.js --command=status
```

> `.env.keys` is gitignored. Never commit it. You can safely commit the encrypted `.env` file.

### Local Figma Connector (optional)
```bash
cd .github/skills/local-figma-connector
npm install
# Follow README.md for FIGMA_TOKEN setup
```

---

## 3. Configure the Copilot Instructions

Open `.github/copilot-instructions.md` — this is the service-level context file that Claude reads at the start of every session. Keep it updated with:

- Service overview and purpose
- Tech stack (language, framework, database, infrastructure)
- Development patterns and conventions
- Common commands (`yarn start`, `yarn build`, `yarn test`)
- GraphQL / API patterns specific to your service

---

## 4. Install Hooks

Hooks are registered via `hooks.json`. Ensure the hook scripts are executable:

```bash
chmod +x .github/hooks/*.py
```

VS Code / Claude Code picks up `hooks.json` automatically on session start.

---

## 5. Run Your First Pipeline

```bash
# In GitHub Copilot Chat (Claude Code panel):
/orchestrator-start TRX-XXXX
```

Watch the `outputs/<TICKET_ID>/` folder populate in real time as each agent completes.

---

## Updating copilot-instructions.md

Keep this file current. Agents use it to understand service context without reading the entire codebase. Recommended sections:

```markdown
## Service Overview
## Tech Stack
## Development Patterns
## Environment & Setup
## Common Commands
## GraphQL Federation (if applicable)
## Code Conventions
## Testing Approach
## Known Constraints
```

---

## Troubleshooting

| Issue | Resolution |
|-------|-----------|
| Agent 0 fails with credential error | Run `node index.js --command=test-connection` in the atlassian-connector directory |
| Submodule not found | Run `git submodule update --init --recursive` |
| Fixer agent not triggering | Check `verification_report.md` — Fixer only runs on Critical/High severity |
| Telemetry not recording | Confirm `observability-hook.py` started otel-collector; check port 13133 |
| Figma connector returning empty | Ensure the Figma URL contains a `node-id` parameter or provide desktop selection |
