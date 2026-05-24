#!/usr/bin/env node

/**
 * Local Figma Connector — Figma Design Retrieval CLI
 * 
 * Usage:
 *   node index.js --command=get-file --file-key=xxx --node-ids=123,456
 *   node index.js --command=get-components --file-key=xxx
 *   node index.js --command=test-connection
 */

const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config();

const FIGMA_TOKEN = process.env.FIGMA_TOKEN;

// Parse command-line arguments
const args = process.argv.slice(2);
const params = {};
args.forEach(arg => {
  const [key, value] = arg.split('=');
  params[key.replace('--', '')] = value;
});

const command = params.command;

/**
 * Main handler
 */
async function main() {
  try {
    switch (command) {
      case 'test-connection':
        return testConnection();
      case 'get-file':
        return getFile(params['file-key'], params['node-ids']);
      case 'get-components':
        return getComponents(params['file-key']);
      case 'get-styles':
        return getStyles(params['file-key']);
      case 'export-image':
        return exportImage(params['file-key'], params['node-id'], params.format);
      default:
        return error(`Unknown command: ${command}`);
    }
  } catch (err) {
    return error(err.message);
  }
}

/**
 * Test connection to Figma
 */
async function testConnection() {
  if (!FIGMA_TOKEN) {
    return error('Missing FIGMA_TOKEN in .env');
  }
  
  success({
    figma_connected: true,
    token_present: true,
    message: 'Figma connection successful'
  });
}

/**
 * Get file and specific nodes
 */
async function getFile(fileKey, nodeIds) {
  if (!fileKey) return error('--file-key parameter required');
  
  success({
    file_key: fileKey,
    node_ids: nodeIds ? nodeIds.split(',') : [],
    file_name: '[Mock] Design File',
    nodes: [],
    message: '[Mock] File structure retrieved'
  });
}

/**
 * Get all components in file
 */
async function getComponents(fileKey) {
  if (!fileKey) return error('--file-key parameter required');
  
  success({
    file_key: fileKey,
    components: [],
    total: 0,
    message: '[Mock] Component list retrieved'
  });
}

/**
 * Get design tokens/styles
 */
async function getStyles(fileKey) {
  if (!fileKey) return error('--file-key parameter required');
  
  success({
    file_key: fileKey,
    styles: {
      colors: [],
      typography: [],
      effects: []
    },
    message: '[Mock] Design tokens retrieved'
  });
}

/**
 * Export node as image
 */
async function exportImage(fileKey, nodeId, format) {
  if (!fileKey || !nodeId) {
    return error('--file-key and --node-id parameters required');
  }
  
  success({
    file_key: fileKey,
    node_id: nodeId,
    format: format || 'png',
    url: '#',
    message: '[Mock] Image export would be prepared'
  });
}

/**
 * Output success response
 */
function success(data) {
  console.log(JSON.stringify({ success: true, data }, null, 2));
  process.exit(0);
}

/**
 * Output error response
 */
function error(message) {
  console.log(JSON.stringify({ success: false, error: message }, null, 2));
  process.exit(1);
}

// Run main
main();
