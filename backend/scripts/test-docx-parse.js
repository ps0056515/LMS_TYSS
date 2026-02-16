#!/usr/bin/env node
/**
 * Test Word (.docx) parsing.
 * Run: node scripts/test-docx-parse.js [path-to-docx]
 *
 * If no path given, checks for content-inbox/*.docx and processes first one.
 */
const path = require('path');
const fs = require('fs');

const INBOX = path.resolve(__dirname, '..', '..', 'content-inbox');

async function testDocx(filePath) {
  let mammoth;
  try {
    mammoth = require('mammoth');
  } catch (e) {
    console.error('mammoth not installed. Run: npm install mammoth');
    process.exit(1);
  }

  if (!fs.existsSync(filePath)) {
    console.error('File not found:', filePath);
    process.exit(1);
  }

  console.log('Testing Word parse:', filePath);
  const buf = fs.readFileSync(filePath);
  const { value: html, messages } = await mammoth.convertToHtml({ buffer: buf });

  console.log('Converted to HTML, length:', html.length);
  if (messages.length) console.log('Warnings:', messages);
  console.log('--- First 500 chars ---\n', html.substring(0, 500));
}

const arg = process.argv[2];
if (arg) {
  testDocx(path.resolve(arg));
} else {
  const files = fs.readdirSync(INBOX).filter((f) => f.endsWith('.docx'));
  if (files.length === 0) {
    console.log('No .docx in content-inbox. Create a Word doc or run: node scripts/test-docx-parse.js path/to/your.docx');
    process.exit(0);
  }
  testDocx(path.join(INBOX, files[0]));
}
