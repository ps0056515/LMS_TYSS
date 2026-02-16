#!/usr/bin/env node
/**
 * Content Inbox Parser
 * Scans content-inbox/, parses .md and .docx files into curriculum JSON,
 * outputs to content-inbox/output/, and moves processed files to done/.
 *
 * Run: npm run parse-inbox (from backend/) or node scripts/parse-inbox.js
 */

const fs = require('fs');
const path = require('path');
const { parseMarkdown, htmlToMarkdown, toCurriculumEntry } = require('./parser');

const INBOX = path.resolve(__dirname, '..', '..', 'content-inbox');
const OUTPUT_DIR = path.join(INBOX, 'output');
const DONE_DIR = path.join(INBOX, 'done');

const SKIP_FILES = ['_TRAINER_GUIDE.md', 'README.md', 'CONTENT_ROADMAP.md'];
const SKIP_DIRS = ['templates', 'done', 'output'];

// ---------------------------------------------------------------------------
// Word (docx) parser via mammoth
// ---------------------------------------------------------------------------
async function parseDocx(filePath) {
  let mammoth;
  try {
    mammoth = require('mammoth');
  } catch (e) {
    console.warn('mammoth not installed: npm install mammoth. Skipping .docx files.');
    return null;
  }
  const buf = fs.readFileSync(filePath);
  const { value } = await mammoth.convertToHtml({ buffer: buf });
  const baseName = path.basename(filePath, '.docx');
  return parseMarkdown(htmlToMarkdown(value), path.basename(filePath));
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  if (!fs.existsSync(INBOX)) {
    console.error('Content inbox not found:', INBOX);
    process.exit(1);
  }

  [OUTPUT_DIR, DONE_DIR].forEach(dir => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  });

  function collectFiles(dir, base = '') {
    const out = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      const rel = base ? path.join(base, e.name) : e.name;
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (SKIP_DIRS.includes(e.name)) continue;
        out.push(...collectFiles(full, rel));
      } else if ((e.name.endsWith('.md') || e.name.endsWith('.docx')) && !SKIP_FILES.includes(e.name)) {
        out.push({ rel, full });
      }
    }
    return out;
  }

  const files = collectFiles(INBOX);
  if (files.length === 0) {
    console.log('No .md or .docx files in content-inbox (or subfolders). Nothing to process.');
    return;
  }

  const outputPath = path.join(OUTPUT_DIR, 'parsed-curriculum.json');
  let allParsed = [];
  let dayNum = 100;
  const weekNum = 20;
  if (fs.existsSync(outputPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(outputPath, 'utf8'));
      if (Array.isArray(existing) && existing.length > 0) {
        allParsed = existing;
        const maxDay = Math.max(...existing.map((e) => e.day || 0));
        dayNum = maxDay + 1;
        console.log('Merging with existing curriculum (' + existing.length + ' days, next day: ' + dayNum + ')\n');
      }
    } catch (e) {
      console.warn('Could not load existing parsed curriculum:', e.message);
    }
  }

  for (const { rel, full: fullPath } of files) {
    const file = path.basename(rel);
    console.log('Processing:', file);

    try {
      let parsed;
      if (file.endsWith('.md')) {
        const content = fs.readFileSync(fullPath, 'utf8');
        parsed = parseMarkdown(content, rel);
      } else {
        parsed = await parseDocx(fullPath);
        if (!parsed) continue;
        if (typeof parsed === 'object' && !Array.isArray(parsed)) parsed.sourceFile = rel;
      }

      const dir = path.dirname(rel);
      const folderTech = dir && dir !== '.' ? dir.replace(/[/\\]/g, '-') : null;
      const items = Array.isArray(parsed) ? parsed : [parsed];
      for (let p of items) {
        p.sourceFile = rel;
        if (folderTech) p.technology = folderTech;
        if (!p.lessons?.length && !p.dayTitle) continue;
        const entry = toCurriculumEntry(p, dayNum++, weekNum);
        allParsed.push(entry);
      }

      const doneSubdir = path.join(DONE_DIR, path.dirname(rel));
      if (!fs.existsSync(doneSubdir)) fs.mkdirSync(doneSubdir, { recursive: true });
      fs.renameSync(fullPath, path.join(DONE_DIR, rel));
      console.log('  → moved to done/' + rel + (items.length > 1 ? ` (${items.length} days)` : ''));
    } catch (err) {
      console.error('  ✗ Error:', err.message);
    }
  }

  fs.writeFileSync(outputPath, JSON.stringify(allParsed, null, 2), 'utf8');
  console.log('\nOutput written to:', outputPath);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
