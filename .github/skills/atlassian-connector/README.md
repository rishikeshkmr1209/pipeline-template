# Atlassian Connector Skill

This skill provides CLI tools for agents to interact with Jira and Confluence.

## Setup

```bash
npm install
cp .env.example .env
# Edit .env with your Jira credentials
node index.js --command=test-connection
```

## Environment Variables

```env
JIRA_URL=https://your-org.atlassian.net
JIRA_EMAIL=your-email@example.com
JIRA_API_TOKEN=your-api-token
CONFLUENCE_URL=https://your-org.atlassian.net/wiki
```

## Available Commands

### Jira Commands

- `get-ticket --ticket=TRX-7712` — Get ticket summary
- `get-details --ticket=TRX-7712 --output-dir=./inputs` — Get full details + attachments
- `get-linked --ticket=TRX-7712` — Get linked issues
- `get-comments --ticket=TRX-7712` — Get all comments
- `get-attachments --ticket=TRX-7712` — List attachments
- `get-epic --ticket=TRX-7712` — Get parent epic
- `get-sprint --ticket=TRX-7712` — Get current sprint
- `test-connection` — Test Jira credentials

### Confluence Commands

- `search-confluence --query="my search"` — Search pages
- `get-page --id=123456` or `--title="Page Title"` — Get page content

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
