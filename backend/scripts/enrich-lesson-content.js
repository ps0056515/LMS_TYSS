#!/usr/bin/env node
/**
 * Enriches sparse lesson content using Claude AI.
 * Updates parsed-curriculum.json directly with richer description, scenario,
 * summary, keyPoints, pitfalls, industryContext, progressiveLevels.
 *
 * Usage:
 *   node scripts/enrich-lesson-content.js                    # All sparse lessons
 *   node scripts/enrich-lesson-content.js --limit 10        # First 10 only
 *   node scripts/enrich-lesson-content.js --dry-run         # Preview, no changes
 *   node scripts/enrich-lesson-content.js --technology "Python-Full-Stack"  # Filter by tech
 *
 * Requires: ANTHROPIC_API_KEY in env
 */
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const Anthropic = require('@anthropic-ai/sdk');

const PARSED_PATH = path.resolve(__dirname, '..', '..', 'content-inbox', 'output', 'parsed-curriculum.json');

const SPARSE_THRESHOLDS = {
  descriptionMinChars: 150,
  summaryMinChars: 80,
  keyPointsMinItems: 3,
  keyPointMinChars: 40,
  pitfallMinChars: 30
};

function isSparse(lesson) {
  const desc = (lesson.description || '').trim();
  const summary = (lesson.summary || '').trim();
  const keyPoints = lesson.keyPoints || [];
  const pitfalls = lesson.pitfalls || [];
  const hasScenario = !!(lesson.scenario || '').trim();
  const hasIndustryContext = !!(lesson.industryContext || '').trim();
  const hasProgressiveLevels = (lesson.progressiveLevels || []).length >= 2;

  if (desc.length >= SPARSE_THRESHOLDS.descriptionMinChars && 
      summary.length >= SPARSE_THRESHOLDS.summaryMinChars &&
      hasScenario && hasIndustryContext) {
    return false;
  }
  if (desc.length < 80) return true;
  if (summary.length < SPARSE_THRESHOLDS.summaryMinChars) return true;
  if (keyPoints.length > 0 && keyPoints.some(p => (p || '').length < SPARSE_THRESHOLDS.keyPointMinChars)) return true;
  if (pitfalls.length > 0 && pitfalls.some(p => (p || '').length < SPARSE_THRESHOLDS.pitfallMinChars)) return true;
  if (!hasScenario) return true;
  return false;
}

async function enrichLesson(anthropic, lesson, dayTitle, technology) {
  const langHint = /java|spring|jdbc|jpa/i.test(technology) ? 'Java' 
    : /python|django|flask|fastapi/i.test(technology) ? 'Python' 
    : /react|angular|javascript|css|html|vue|typescript/i.test(technology) ? 'JavaScript/TypeScript'
    : 'appropriate for the topic';

  const prompt = `You are a curriculum author. Expand this lesson's content to be substantive and useful for learners.
Keep the same topic and intent. Add depth, real-world context, and clarity.

Lesson title: ${lesson.title}
Current description: ${(lesson.description || '').slice(0, 500)}
Current summary: ${(lesson.summary || '').slice(0, 300)}
Day/Module: ${dayTitle}
Technology: ${technology}

Generate a JSON object with these fields (expand/improve each). Use EXACT keys:
- scenario: 2-4 sentences. A concrete situation where a developer would need this skill.
- description: 2-3 paragraphs. Explain the concept, when/why to use it, and key ideas.
- descriptionLong: same as description (for display)
- keyPoints: array of 4-6 strings. Each 1-2 sentences with brief explanation.
- summary: 2 short paragraphs. Recap and when to use vs alternatives.
- pitfalls: array of 3-4 strings. Common mistakes with brief explanation each.
- industryContext: 2-3 sentences. Real tools, companies, or frameworks that use this.
- progressiveLevels: array of 3 strings. "Level 1: ...", "Level 2: ...", "Level 3: ..." for difficulty progression.

Output ONLY valid JSON. No markdown, no explanation. Code examples stay as-is.`;

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 2048,
    messages: [{ role: 'user', content: prompt }]
  });

  const text = response.content.find(c => c.type === 'text')?.text || '{}';
  try {
    const cleaned = text.replace(/```json\s*/i, '').replace(/```\s*$/, '').trim();
    return JSON.parse(cleaned);
  } catch (e) {
    throw new Error(`Failed to parse AI response: ${text.slice(0, 300)}`);
  }
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const verbose = args.includes('--verbose');
  const limitIdx = args.indexOf('--limit');
  const limit = limitIdx >= 0 ? parseInt(args[limitIdx + 1], 10) : Infinity;
  const techIdx = args.indexOf('--technology');
  const techFilter = techIdx >= 0 ? args[techIdx + 1] : null;

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!dryRun && !apiKey) {
    console.error('ANTHROPIC_API_KEY required. Use --dry-run to preview.');
    process.exit(1);
  }

  let parsed = [];
  try {
    const raw = fs.readFileSync(PARSED_PATH, 'utf8');
    parsed = JSON.parse(raw);
  } catch (e) {
    console.error('Could not load parsed-curriculum.json:', e.message);
    process.exit(1);
  }

  const toEnrich = [];
  for (const dayData of parsed) {
    if (techFilter && !(dayData.technology || '').includes(techFilter) && !(dayData.sourceFile || '').includes(techFilter)) {
      continue;
    }
    for (let i = 0; i < (dayData.lessons || []).length; i++) {
      const lesson = dayData.lessons[i];
      if (isSparse(lesson)) {
        toEnrich.push({
          dayData,
          lessonIndex: i,
          lesson,
          day: dayData.day,
          dayTitle: dayData.title,
          technology: dayData.technology || dayData.sourceFile || 'Unknown'
        });
      }
    }
  }

  const toProcess = toEnrich.slice(0, limit);
  console.log(`\nSparse lessons found: ${toEnrich.length}`);
  console.log(`Will enrich: ${toProcess.length}${dryRun ? ' (dry-run)' : ''}\n`);

  if (toProcess.length === 0) {
    console.log('No sparse lessons to enrich.');
    return;
  }

  const anthropic = apiKey ? new Anthropic({ apiKey }) : null;
  let enriched = 0;
  let errors = 0;

  for (let i = 0; i < toProcess.length; i++) {
    const { dayData, lessonIndex, lesson, dayTitle, technology } = toProcess[i];
    console.log(`[${i + 1}/${toProcess.length}] Day ${dayData.day} - ${lesson.title}`);

    if (dryRun) {
      console.log('  (skipped - dry run)\n');
      continue;
    }

    try {
      const generated = await enrichLesson(anthropic, lesson, dayTitle, technology);
      Object.assign(lesson, generated);
      enriched++;
      if (verbose) {
        console.log('  ---');
        console.log('  scenario:', (generated.scenario || '').slice(0, 80) + '...');
        console.log('  description:', (generated.description || '').slice(0, 80) + '...');
      }
      console.log('  ✓ Enriched\n');
      await new Promise(r => setTimeout(r, 600));
    } catch (err) {
      console.error('  ✗ Error:', err.message, '\n');
      errors++;
    }
  }

  if (!dryRun && enriched > 0) {
    fs.writeFileSync(PARSED_PATH, JSON.stringify(parsed, null, 2), 'utf8');
    console.log(`\n══════════════════════════════════════`);
    console.log(`Saved ${PARSED_PATH}`);
    console.log(`Enriched: ${enriched}, Errors: ${errors}`);
    console.log(`══════════════════════════════════════\n`);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
