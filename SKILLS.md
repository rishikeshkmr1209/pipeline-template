# Skills

Skills are reusable CLI tools that agents invoke to interact with external systems. They live in `.github/skills/` and are **not** invoked directly by users — agents load and call them during their workflow.

Each skill has:
- A `SKILL.md` that describes available commands, expected inputs/outputs, and error handling
- An `index.js` (Node) or equivalent entry point
- A `.env` for secrets (never committed; encrypted via `dotenvx`)

---

## atlassian-connector

**Path:** `.github/skills/atlassian-connector/`  
**Purpose:** Jira and Confluence operations

All commands run via:
```bash
node .github/skills/atlassian-connector/index.js --command=<command> [options]
```
Returns **JSON to stdout**. On failure: `{ "success": false, "error": "..." }`.

### Jira Commands

| Command | Purpose | Example |
|---------|---------|---------|
| `get-details` | Primary: full ticket with attachments, downloads images | `--command=get-details --ticket=TRX-7173 --include-all --output-dir=.github/agents/agents-workflow/inputs` |
| `get-ticket` | Summary + core fields only | `--command=get-ticket --ticket=TRX-7173` |
| `get-linked` | Linked issues (blocks, relates, etc.) | `--command=get-linked --ticket=TRX-7173` |
| `get-comments` | All comments on a ticket | `--command=get-comments --ticket=TRX-7173` |
| `get-attachments` | List attachments | `--command=get-attachments --ticket=TRX-7173` |
| `get-epic` | Parent epic | `--command=get-epic --ticket=TRX-7173` |
| `get-sprint` | Current sprint | `--command=get-sprint --ticket=TRX-7173` |
| `test-connection` | Verify credentials | `--command=test-connection` |

### Jira Ticket ID Detection

Any `PROJECT-NNNN`-style string is treated as a ticket ID: `INTL-1234`, `TRX-7173`, `ORD-456`, `ILO-789`. Extract from user prompts, file paths, or requirement content.

### Confluence Commands

| Command | Purpose |
|---------|---------|
| `search-confluence` | Search by query string |
| `get-page` | Fetch page content by ID or title |
| `get-children` | List child pages |

---

## github-connector

**Path:** `.github/skills/github-connector/`  
**Purpose:** Git and GitHub operations across the monorepo and submodules

Uses `dotenvx` for encrypted `GITHUB_TOKEN` storage — never stored in plaintext.

### Setup
```bash
cd .github/skills/github-connector
npx dotenvx set GITHUB_TOKEN "ghp_your_token"
npx dotenvx set MONOREPO_ROOT "/path/to/intl-dev"
npx dotenvx set GITHUB_ORG "rbilabs"
```

### Key Commands

| Command | Purpose |
|---------|---------|
| `status` | Monorepo and submodule status |
| `get-branch` | Current branch info |
| `list-prs` | Open PRs for a branch |
| `create-pr` | Open a pull request |
| `get-file` | Read a file from a specific branch |

> **Note:** Always parse the `success` field. If a submodule update fails, do **not** silently continue — surface the error.

---

## local-figma-connector

**Path:** `.github/skills/local-figma-connector/`  
**Purpose:** Retrieve Figma design specs, component details, and screen layouts

Agents load this skill when:
- The JIRA ticket contains a Figma URL
- UI/UX questions cannot be resolved from the codebase alone
- The design spec references screen names or component states not in source code

### When Agents Use It
- Agent 1 (Problem Decomposer): resolve layout, spacing, and copy questions before asking the user
- Agent 2 (Design Architect): extract component structure and design tokens
- Agent 2a (Design Critic): verify implementation against Figma screens

> If no `node-id` is in the Figma URL, desktop selection is required — ask the user only if the design still cannot be resolved programmatically.
