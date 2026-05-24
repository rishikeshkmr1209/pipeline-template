# Local Figma Connector Skill

This skill provides CLI tools for agents to retrieve design specs and components from Figma.

## Setup

```bash
npm install
npx dotenvx set FIGMA_TOKEN "figd_your_personal_access_token"
node index.js --command=test-connection
```

## Environment Variables

```env
FIGMA_TOKEN=figd_xxxxxxxxxxxxxxxxxxxx
```

> Get your token from: Figma → Settings → Account → Personal access tokens

## Available Commands

- `test-connection` — Test Figma token validity
- `get-file --file-key=xxx` — Get file structure
- `get-file --file-key=xxx --node-ids=123,456,789` — Get specific nodes
- `get-components --file-key=xxx` — List all components
- `get-styles --file-key=xxx` — Get design tokens (colors, typography, effects)
- `export-image --file-key=xxx --node-id=123 --format=png` — Export node as image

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

## File Key Extraction

The Figma file key is in the URL:
```
https://www.figma.com/file/[FILE_KEY]/[FILE_NAME]
```

Example:
```
https://www.figma.com/file/abc123xyz/MyDesignFile
                      ^^^^^^^^^^
                      FILE_KEY
```

## Node ID Extraction

When you want specific frames/components, use the node-id:
```
https://www.figma.com/file/abc123xyz/MyDesignFile?node-id=123:456
                                                           ^^^^^^^^
                                                           NODE_ID
```
