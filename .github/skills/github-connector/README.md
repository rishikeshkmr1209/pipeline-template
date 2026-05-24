# GitHub Connector Skill

This skill provides CLI tools for agents to interact with Git and GitHub across the monorepo.

## Setup

```bash
npm install
npx dotenvx set GITHUB_TOKEN "ghp_your_personal_access_token"
npx dotenvx set MONOREPO_ROOT "/path/to/intl-dev"
npx dotenvx set GITHUB_ORG "your-org"
node index.js --command=status
```

## Environment Variables

```env
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx
MONOREPO_ROOT=/path/to/intl-dev
GITHUB_ORG=your-org-name
```

> **Important:** `.env.keys` is gitignored. Never commit it. The encrypted `.env` file can be safely committed.

## Available Commands

- `status` — Get monorepo and GitHub connection status
- `get-branch` — Get current branch info
- `get-file --file=src/index.ts --branch=main` — Read file from branch
- `list-prs --branch=feature-x` — List open PRs for branch
- `create-branch --branch=feature-x --base=main` — Create new branch
- `create-pr --title="..." --head=feature-x --base=main --body="..."` — Create pull request

## Output Format

All commands return JSON:

```json
{
  "success": true,
  "data": { ... }
}
```

Or on error:

```json
{
  "success": false,
  "error": "Error message"
}
```

## Key Rules

- **Always parse the `success` field** — never silently continue on failure
- **Check submodule status** before reading files
- **Handle git conflicts gracefully** — surface to agent for manual resolution
