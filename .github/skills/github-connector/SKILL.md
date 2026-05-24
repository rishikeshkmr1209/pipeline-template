# GitHub Connector Skill — Agent Documentation

## Purpose

Provides agents with CLI access to Git and GitHub for:
- Reading files from any branch
- Checking branch status and submodule state
- Creating branches and pull requests
- Listing open PRs

## Commands Available to Agents

### Status & Info

**Command:** `status`
- **Purpose:** Check monorepo and GitHub connection
- **Returns:** Root directory, org name, connection status

**Command:** `get-branch`
- **Purpose:** Get current branch info
- **Returns:** Branch name, remote, tracking, ahead/behind counts

### File Operations

**Command:** `get-file`
- **Purpose:** Read file content from any branch
- **Required:** `--file=<path>`
- **Optional:** `--branch=<branch_name>` (defaults to `main`)
- **Returns:** File content or error if not found

### Pull Request Operations

**Command:** `list-prs`
- **Purpose:** List open PRs for a branch
- **Optional:** `--branch=<branch_name>`
- **Returns:** Array of PR objects

**Command:** `create-pr`
- **Purpose:** Create a new pull request
- **Required:** `--title=<text>`, `--head=<branch>`
- **Optional:** `--base=<branch>` (defaults to `main`), `--body=<text>`
- **Returns:** PR number, URL, and confirmation

### Branch Operations

**Command:** `create-branch`
- **Purpose:** Create a new branch
- **Required:** `--branch=<branch_name>`
- **Optional:** `--base=<branch_name>` (defaults to `main`)
- **Returns:** Confirmation and branch info

## Error Handling

Always check the `success` field:

```javascript
const result = JSON.parse(cliOutput);
if (!result.success) {
  // Handle error — agent should surface to user
  throw new Error(result.error);
}
```

## Common Patterns for Agents

### Check if file exists before reading
```bash
node .github/skills/github-connector/index.js \
  --command=get-file \
  --file=src/utils/helpers.ts \
  --branch=main
```

### List PRs before creating new one
```bash
node .github/skills/github-connector/index.js \
  --command=list-prs \
  --branch=feature-x
```

## Setup Requirements

Before agents can use this skill:

1. Install dependencies: `npm install`
2. Set GITHUB_TOKEN: `npx dotenvx set GITHUB_TOKEN "ghp_..."`
3. Set MONOREPO_ROOT: `npx dotenvx set MONOREPO_ROOT "/path/to/repo"`
4. Test connection: `node index.js --command=status`

See `README.md` for detailed setup.
