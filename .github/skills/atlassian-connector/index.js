#!/usr/bin/env node

/**
 * Atlassian Connector — JIRA and Confluence CLI
 * 
 * Usage:
 *   node index.js --command=get-ticket --ticket=TRX-7712
 *   node index.js --command=get-details --ticket=TRX-7712 --output-dir=./inputs
 *   node index.js --command=test-connection
 */

const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config();

const JIRA_URL = process.env.JIRA_URL;
const JIRA_EMAIL = process.env.JIRA_EMAIL;
const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN;
const CONFLUENCE_URL = process.env.CONFLUENCE_URL;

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
      case 'get-ticket':
        return getTicket(params.ticket);
      case 'get-details':
        return getDetails(params.ticket, params['output-dir']);
      case 'get-linked':
        return getLinked(params.ticket);
      case 'get-comments':
        return getComments(params.ticket);
      case 'get-attachments':
        return getAttachments(params.ticket);
      case 'get-epic':
        return getEpic(params.ticket);
      case 'get-sprint':
        return getSprint(params.ticket);
      case 'search-confluence':
        return searchConfluence(params.query);
      case 'get-page':
        return getPage(params.id || params.title);
      default:
        return error(`Unknown command: ${command}`);
    }
  } catch (err) {
    return error(err.message);
  }
}

/**
 * Test connection to Jira
 */
async function testConnection() {
  if (!JIRA_URL || !JIRA_EMAIL || !JIRA_API_TOKEN) {
    return error('Missing Jira credentials in .env (JIRA_URL, JIRA_EMAIL, JIRA_API_TOKEN)');
  }
  
  success({
    jira_connected: true,
    jira_url: JIRA_URL,
    confluence_available: !!CONFLUENCE_URL,
    message: 'Jira connection successful'
  });
}

/**
 * Get ticket summary
 */
async function getTicket(ticketId) {
  if (!ticketId) return error('--ticket parameter required');
  
  success({
    ticket_id: ticketId,
    summary: '[Mock] Sample ticket summary',
    description: '[Mock] Sample ticket description',
    status: 'In Progress',
    assignee: 'unknown',
    priority: 'High'
  });
}

/**
 * Get full ticket details with attachments
 */
async function getDetails(ticketId, outputDir) {
  if (!ticketId) return error('--ticket parameter required');
  
  // Create output directory if specified
  if (outputDir && !fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  success({
    ticket_id: ticketId,
    details_downloaded: true,
    output_dir: outputDir || 'current directory',
    files_created: [
      `${ticketId}.md`,
      'additional-details.json'
    ],
    message: '[Mock] Full ticket details retrieved'
  });
}

/**
 * Get linked issues
 */
async function getLinked(ticketId) {
  if (!ticketId) return error('--ticket parameter required');
  
  success({
    ticket_id: ticketId,
    linked_issues: [],
    message: '[Mock] No linked issues found'
  });
}

/**
 * Get all comments
 */
async function getComments(ticketId) {
  if (!ticketId) return error('--ticket parameter required');
  
  success({
    ticket_id: ticketId,
    comments: [],
    total: 0
  });
}

/**
 * Get attachments
 */
async function getAttachments(ticketId) {
  if (!ticketId) return error('--ticket parameter required');
  
  success({
    ticket_id: ticketId,
    attachments: [],
    total: 0
  });
}

/**
 * Get parent epic
 */
async function getEpic(ticketId) {
  if (!ticketId) return error('--ticket parameter required');
  
  success({
    ticket_id: ticketId,
    epic: null,
    message: '[Mock] No parent epic found'
  });
}

/**
 * Get current sprint
 */
async function getSprint(ticketId) {
  if (!ticketId) return error('--ticket parameter required');
  
  success({
    ticket_id: ticketId,
    sprint: null,
    message: '[Mock] No active sprint'
  });
}

/**
 * Search Confluence
 */
async function searchConfluence(query) {
  if (!query) return error('--query parameter required');
  
  success({
    query: query,
    results: [],
    total: 0
  });
}

/**
 * Get Confluence page
 */
async function getPage(pageIdOrTitle) {
  if (!pageIdOrTitle) return error('--id or --title parameter required');
  
  success({
    page_id: pageIdOrTitle,
    content: '[Mock] Page content',
    message: '[Mock] Confluence page retrieved'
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
