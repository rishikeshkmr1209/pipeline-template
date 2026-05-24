# Atlassian Connector Skill — Agent Documentation

## Purpose

Provides agents with CLI access to Jira and Confluence for:
- Downloading full ticket details and attachments
- Searching and retrieving Confluence pages
- Fetching linked issues, comments, and epic information

## Commands Available to Agents

### Jira Ticket Operations

**Command:** `get-details`
- **Purpose:** Download full ticket with attachments
- **Required:** `--ticket=<TICKET_ID>`
- **Optional:** `--output-dir=<path>`
- **Returns:** Markdown file + JSON metadata + downloaded images

**Command:** `get-ticket`
- **Purpose:** Quick ticket summary
- **Required:** `--ticket=<TICKET_ID>`
- **Returns:** Summary, description, status, assignee, priority

**Command:** `get-linked`
- **Purpose:** Get related tickets
- **Returns:** List of linked issues

**Command:** `get-comments`
- **Purpose:** Retrieve all comments
- **Returns:** Array of comment objects

**Command:** `get-epic`
- **Purpose:** Get parent epic
- **Returns:** Epic ticket ID or null

**Command:** `get-sprint`
- **Purpose:** Get current sprint
- **Returns:** Sprint name or null

### Confluence Operations

**Command:** `search-confluence`
- **Purpose:** Full-text search
- **Required:** `--query=<search terms>`

**Command:** `get-page`
- **Purpose:** Fetch page by ID or title
- **Required:** `--id=<page_id>` OR `--title=<page_title>`

## Error Handling

Always check the `success` field:

```javascript
const result = JSON.parse(cliOutput);
if (!result.success) {
  // Handle error
  console.error(result.error);
}
```

## Setup Requirements

Before agents can use this skill:

1. Install dependencies: `npm install`
2. Create `.env` with Jira credentials
3. Test connection: `node index.js --command=test-connection`

See `README.md` for detailed setup.
