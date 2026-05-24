# Local Figma Connector Skill — Agent Documentation

## Purpose

Provides agents with CLI access to Figma for:
- Retrieving design specs and component structures
- Accessing design tokens (colors, typography, effects)
- Exporting design assets
- Validating UI/UX against Figma mockups

## Commands Available to Agents

### Connection & Validation

**Command:** `test-connection`
- **Purpose:** Verify Figma token is valid
- **Returns:** Connection status

### File & Component Access

**Command:** `get-file`
- **Purpose:** Retrieve file structure
- **Required:** `--file-key=<key>`
- **Optional:** `--node-ids=<comma-separated-ids>`
- **Returns:** File structure, page names, component hierarchy

**Command:** `get-components`
- **Purpose:** List all components in a file
- **Required:** `--file-key=<key>`
- **Returns:** Array of component objects with metadata

### Design System Access

**Command:** `get-styles`
- **Purpose:** Retrieve design tokens
- **Required:** `--file-key=<key>`
- **Returns:** Color palette, typography styles, effects (shadows, blurs, etc.)

### Asset Export

**Command:** `export-image`
- **Purpose:** Export node as image for reference
- **Required:** `--file-key=<key>`, `--node-id=<id>`
- **Optional:** `--format=<png|svg|pdf>` (defaults to `png`)
- **Returns:** Export URL or base64 data

## When Agents Use This Skill

### Agent 1 (Problem Decomposer)
- Loads connector when Figma URL is in the ticket
- Resolves layout, spacing, and copy questions
- Extracts responsive breakpoints from designs

### Agent 2 (Design Architect)
- Retrieves component structure and design tokens
- Maps Figma components to code components
- Documents design system relationships

### Agent 2a (Design Critic)
- Verifies implementation matches Figma screens
- Compares colors, typography, spacing
- Flags deviations

## Error Handling

Always check the `success` field:

```javascript
const result = JSON.parse(cliOutput);
if (!result.success) {
  // If error is "no-node-id", ask user to select desktop
  if (result.error.includes('node-id')) {
    // Surface error to user for manual selection
  }
  throw new Error(result.error);
}
```

## Common Patterns for Agents

### Extract file key from Figma URL
```javascript
const url = "https://www.figma.com/file/abc123xyz/MyDesignFile?node-id=123:456";
const fileKey = url.split('/file/')[1].split('/')[0]; // "abc123xyz"
const nodeId = url.split('node-id=')[1]; // "123:456"
```

### Get all components and map to code
```bash
node .github/skills/local-figma-connector/index.js \
  --command=get-components \
  --file-key=abc123xyz
```

### Validate specific screen against code
```bash
node .github/skills/local-figma-connector/index.js \
  --command=get-file \
  --file-key=abc123xyz \
  --node-ids=123:456,789:012
```

## Setup Requirements

Before agents can use this skill:

1. Install dependencies: `npm install`
2. Get Figma personal access token (Figma → Settings → Account)
3. Set token: `npx dotenvx set FIGMA_TOKEN "figd_..."`
4. Test connection: `node index.js --command=test-connection`

See `README.md` for detailed setup.
