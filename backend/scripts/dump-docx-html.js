#!/usr/bin/env node
/**
 * Diagnostic: dump mammoth HTML output from a docx file.
 * Use this to inspect how Word content (tables, whiteboards) becomes HTML.
 *
 * Usage: node scripts/dump-docx-html.js [path-to-docx]
 * Example: node scripts/dump-docx-html.js "../content-inbox/done/Java-Full-Stack/Java_FullStack_With_TOC_And_Diagrams_New_.docx"
 *
 * Output: content-inbox/output/debug-{basename}.html and debug-{basename}.md
 */

const fs = require('fs');
const path = require('path');
const { htmlToMarkdown } = require('./parser');

const INBOX = path.resolve(__dirname, '..', '..', 'content-inbox');
const OUTPUT = path.join(INBOX, 'output');

async function main() {
  let docxPath = process.argv[2];
  if (!docxPath) {
    const doneDir = path.join(INBOX, 'done');
    const candidates = [];
    function walk(dir) {
      try {
        for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, e.name);
          if (e.isDirectory()) walk(full);
          else if (e.name.endsWith('.docx')) candidates.push(full);
        }
      } catch (_) {}
    }
    walk(doneDir);
    if (candidates.length === 0) {
      console.error('No .docx found in content-inbox/done/. Provide path: node dump-docx-html.js <path>');
      process.exit(1);
    }
    docxPath = candidates[0];
    console.log('No path given. Using first docx found:', docxPath);
  }

  const absPath = path.isAbsolute(docxPath) ? docxPath : path.resolve(process.cwd(), docxPath);
  if (!fs.existsSync(absPath)) {
    console.error('File not found:', absPath);
    process.exit(1);
  }

  let mammoth;
  try {
    mammoth = require('mammoth');
  } catch (e) {
    console.error('mammoth not installed. Run: npm install mammoth');
    process.exit(1);
  }

  const buf = fs.readFileSync(absPath);
  const { value: html } = await mammoth.convertToHtml({ buffer: buf });
  const basename = path.basename(absPath, '.docx');

  if (!fs.existsSync(OUTPUT)) fs.mkdirSync(OUTPUT, { recursive: true });

  const htmlPath = path.join(OUTPUT, `debug-${basename}.html`);
  const mdPath = path.join(OUTPUT, `debug-${basename}.md`);

  fs.writeFileSync(htmlPath, html, 'utf8');
  const markdown = htmlToMarkdown(html);
  fs.writeFileSync(mdPath, markdown, 'utf8');

  const tableCount = (html.match(/<table/gi) || []).length;
  const whiteboardMentions = (html.toLowerCase().match(/whiteboard|diagram/g) || []).length;
  const strongWhiteboard = (html.match(/<strong[^>]*>([^<]*(?:whiteboard|diagram)[^<]*)<\/strong>/gi) || []).length;

  console.log('Dump complete.');
  console.log('  HTML:', htmlPath);
  console.log('  MD: ', mdPath);
  console.log('');
  console.log('Stats:');
  console.log('  Tables in HTML:', tableCount);
  console.log('  "whiteboard"/"diagram" mentions:', whiteboardMentions);
  console.log('  Bold labels with whiteboard/diagram:', strongWhiteboard);
  console.log('');
  console.log('Next: Open the HTML/MD files and compare structure to parser expectations.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
