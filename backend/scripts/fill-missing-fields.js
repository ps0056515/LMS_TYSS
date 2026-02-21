#!/usr/bin/env node
/**
 * AI fills missing required lesson fields via Claude.
 * Saves to content-overrides.json (persists across parse-inbox runs).
 *
 * Usage:
 *   npm run fill-missing-fields              # Fill all (requires ANTHROPIC_API_KEY)
 *   npm run fill-missing-fields -- --dry-run  # Preview only, no API calls
 *   npm run fill-missing-fields -- --limit 5 # Fill at most 5 lessons
 *   npm run fill-missing-fields -- --verbose # Print AI-generated content
 *
 * Required fields filled: codeExample, keyPoints, summary, exercise, quiz
 * Recommended (P2–P4): exerciseDetail.starterCode, solutionCode, hints; resources
 * (id, title, description usually exist; skip if missing)
 */
require('dotenv').config();
const Anthropic = require('@anthropic-ai/sdk');
const { getMergedCurriculum } = require('../services/curriculumService');
const { runAudit } = require('../services/auditService');
const { updateLesson } = require('../services/contentOverridesService');

const REQUIRED = ['codeExample', 'keyPoints', 'summary', 'exercise', 'quiz'];
const RECOMMENDED = ['resources', 'exerciseDetail.starterCode', 'exerciseDetail.solutionCode', 'exerciseDetail.hints'];

/**
 * Auto-derive summary from descriptionLong when summary is missing.
 * Takes first 1-2 sentences (up to ~180 chars), cleans up.
 */
function deriveSummaryFromDescriptionLong(descriptionLong) {
  if (!descriptionLong || typeof descriptionLong !== 'string') return null;
  const trimmed = descriptionLong.trim();
  if (trimmed.length < 20) return null;
  const maxLen = 200;
  if (trimmed.length <= maxLen) return trimmed;
  const firstSentenceEnd = trimmed.search(/[.!?]\s+/);
  if (firstSentenceEnd > 0 && firstSentenceEnd < maxLen) {
    const secondEnd = trimmed.slice(firstSentenceEnd + 1).search(/[.!?]\s+/);
    if (secondEnd >= 0 && firstSentenceEnd + 1 + secondEnd + 1 <= maxLen) {
      return trimmed.slice(0, firstSentenceEnd + 1 + secondEnd + 1).trim();
    }
    return trimmed.slice(0, firstSentenceEnd + 1).trim();
  }
  return trimmed.slice(0, maxLen).replace(/\s+\S*$/, '') + '.';
}

function buildLessonMap(curriculum) {
  const byKey = new Map();
  const byDayAndId = new Map();
  for (const day of curriculum) {
    for (let i = 0; i < (day.lessons || []).length; i++) {
      const les = day.lessons[i];
      const key = `${day.day}-${i}`;
      const entry = { day: day.day, lessonIndex: i, lesson: les, dayTitle: day.title, skillPath: day.skillPath || day.technology || 'Unknown' };
      byKey.set(key, entry);
      byDayAndId.set(`${day.day}:${les.id || key}`, entry);
    }
  }
  return { byKey, byDayAndId };
}

async function generateMissingFields(anthropic, lesson, dayTitle, skillPath, missingFields) {
  const langHint = /java|spring|jdbc|jpa/i.test(skillPath) ? 'Java' : /python|django|flask|fastapi/i.test(skillPath) ? 'Python' : /react|angular|javascript|css|html/i.test(skillPath) ? 'JavaScript/HTML' : 'appropriate for the topic';
  const hasExerciseDetail = missingFields.some((f) => f.startsWith('exerciseDetail'));
  let formatSpec = `- codeExample: string, runnable snippet (5-15 lines) in ${langHint}
- keyPoints: array of 3-5 strings
- summary: string, 1-2 sentence recap
- exercise: string, what to build/do (1-2 sentences)
- quiz: array of { q, options, correct } objects (2-4 questions, correct is 0-based index)`;
  if (hasExerciseDetail) formatSpec += `
- exerciseDetail: { starterCode: string, solutionCode: string, hints: array of 2-3 strings }`;
  if (missingFields.includes('resources')) formatSpec += `
- resources: array of { title: string, url: string } (1-3 links to docs)`;

  const prompt = `You are a curriculum author. Generate ONLY the missing lesson fields in valid JSON.

Lesson: ${lesson.title}
Description: ${lesson.description || '(none)'}
Day/Module: ${dayTitle}
Technology: ${skillPath}

Generate these fields (use EXACT keys):
${missingFields.map((f) => `- ${f}`).join('\n')}

Output ONLY a single JSON object. No markdown, no explanation.
Format:${formatSpec}`;

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 2048,
    messages: [{ role: 'user', content: prompt }]
  });

  const text = response.content.find(c => c.type === 'text')?.text || '{}';
  let parsed;
  try {
    const cleaned = text.replace(/```json\s*/i, '').replace(/```\s*$/, '').trim();
    parsed = JSON.parse(cleaned);
  } catch (e) {
    throw new Error(`Failed to parse AI response as JSON: ${text.slice(0, 200)}`);
  }

  const out = {};
  for (const f of missingFields) {
    if (f.startsWith('exerciseDetail.')) {
      const sub = f.split('.')[1];
      if (!out.exerciseDetail) out.exerciseDetail = { ...(lesson.exerciseDetail || {}) };
      if (parsed.exerciseDetail?.[sub] !== undefined) out.exerciseDetail[sub] = parsed.exerciseDetail[sub];
      else if (sub === 'hints' && Array.isArray(parsed.exerciseDetail?.hints)) out.exerciseDetail.hints = parsed.exerciseDetail.hints;
    } else if (parsed[f] !== undefined && parsed[f] !== null) {
      if (f === 'keyPoints' && !Array.isArray(parsed[f])) out[f] = [String(parsed[f])];
      else if (f === 'quiz' && !Array.isArray(parsed[f])) out[f] = [];
      else if (f === 'resources' && !Array.isArray(parsed[f])) out[f] = [];
      else out[f] = parsed[f];
    }
  }
  if (out.exerciseDetail && typeof lesson.exerciseDetail === 'object') {
    out.exerciseDetail = { ...lesson.exerciseDetail, ...out.exerciseDetail };
  }
  return out;
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const verbose = args.includes('--verbose');
  const limitIdx = args.indexOf('--limit');
  const limit = limitIdx >= 0 ? parseInt(args[limitIdx + 1], 10) : Infinity;

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!dryRun && !apiKey) {
    console.error('ANTHROPIC_API_KEY is required. Use --dry-run to preview without filling.');
    process.exit(1);
  }

  const curriculum = getMergedCurriculum();
  const report = runAudit();
  const { byKey, byDayAndId } = buildLessonMap(curriculum);

  const byLesson = new Map();
  for (const item of report.missingRequired || []) {
    if (!REQUIRED.includes(item.field)) continue;
    const lookup = byKey.get(item.lessonId) || byDayAndId.get(`${item.day}:${item.lessonId}`);
    if (!lookup) continue;
    const key = `${lookup.day}-${lookup.lessonIndex}`;
    if (!byLesson.has(key)) byLesson.set(key, { entry: lookup, fields: new Set(), recommended: new Set() });
    byLesson.get(key).fields.add(item.field);
  }
  for (const item of report.missingRecommended || []) {
    const field = item.field;
    if (field === 'exerciseDetail') continue;
    if (field !== 'exerciseDetail.starterCode' && field !== 'exerciseDetail.solutionCode') continue;
    const lookup = byKey.get(item.lessonId) || byDayAndId.get(`${item.day}:${item.lessonId}`);
    if (!lookup) continue;
    const key = `${lookup.day}-${lookup.lessonIndex}`;
    if (!byLesson.has(key)) byLesson.set(key, { entry: lookup, fields: new Set(), recommended: new Set() });
    byLesson.get(key).recommended.add(field);
    byLesson.get(key).recommended.add('exerciseDetail.hints');
  }
  for (const item of report.noResources || []) {
    const lookup = byKey.get(item.lessonId) || byDayAndId.get(`${item.day}:${item.lessonId}`);
    if (!lookup) continue;
    const key = `${lookup.day}-${lookup.lessonIndex}`;
    if (!byLesson.has(key)) byLesson.set(key, { entry: lookup, fields: new Set(), recommended: new Set() });
    byLesson.get(key).recommended.add('resources');
  }

  const tasks = [];
  for (const [, { entry, fields, recommended }] of byLesson) {
    const allMissing = [...fields];
    if (recommended?.size) {
      if (recommended.has('exerciseDetail.starterCode') || recommended.has('exerciseDetail.solutionCode') || recommended.has('exerciseDetail.hints')) {
        ['exerciseDetail.starterCode', 'exerciseDetail.solutionCode', 'exerciseDetail.hints'].forEach((f) => { if (!allMissing.includes(f)) allMissing.push(f); });
      }
      if (recommended.has('resources')) allMissing.push('resources');
    }
    if (allMissing.length === 0) continue;
    tasks.push({ ...entry, missingFields: [...new Set(allMissing)] });
  }

  const toProcess = tasks.slice(0, Number.isFinite(limit) ? limit : tasks.length);
  console.log(`\nLessons with missing required fields: ${tasks.length}`);
  console.log(`Will process: ${toProcess.length}${dryRun ? ' (dry-run, no changes)' : ''}\n`);

  if (toProcess.length === 0) {
    console.log('Nothing to fill.');
    return;
  }

  const anthropic = apiKey ? new Anthropic({ apiKey }) : null;
  let filled = 0;
  let errors = 0;

  for (let i = 0; i < toProcess.length; i++) {
    const { day, lessonIndex, lesson, dayTitle, skillPath, missingFields } = toProcess[i];
    console.log(`[${i + 1}/${toProcess.length}] Day ${day} [${lesson.id || `${day}-${lessonIndex}`}]: ${lesson.title}`);
    console.log(`  Missing: ${missingFields.join(', ')}`);

    if (dryRun) {
      console.log('  (skipped - dry run)\n');
      continue;
    }

    let generated = {};
    if (missingFields.includes('summary') && lesson.descriptionLong) {
      const derived = deriveSummaryFromDescriptionLong(lesson.descriptionLong);
      if (derived) {
        generated.summary = derived;
        if (verbose) console.log('  [auto] summary from descriptionLong');
      }
    }
    const remainingFields = missingFields.filter((f) => !(f === 'summary' && generated.summary));
    if (remainingFields.length === 0 && Object.keys(generated).length > 0) {
      updateLesson(day, lessonIndex, generated, 'fill-missing-fields-script');
      filled++;
      console.log(`  Filled (auto): ${Object.keys(generated).join(', ')}\n`);
      continue;
    }
    if (remainingFields.length > 0 && anthropic) {
      try {
        const aiGenerated = await generateMissingFields(anthropic, lesson, dayTitle, skillPath, remainingFields);
        generated = { ...generated, ...aiGenerated };
      } catch (err) {
        console.error(`  Error: ${err.message}\n`);
        errors++;
        continue;
      }
    } else if (remainingFields.length > 0 && !anthropic) {
      console.log('  (skipped - no API key for remaining fields)\n');
      if (Object.keys(generated).length > 0) {
        updateLesson(day, lessonIndex, generated, 'fill-missing-fields-script');
        filled++;
      }
      continue;
    }

    if (verbose && Object.keys(generated).length > 0) {
      console.log('  --- Generated ---');
      console.log(JSON.stringify(generated, null, 2));
      console.log('  -----------------\n');
    }
    if (Object.keys(generated).length > 0) {
      updateLesson(day, lessonIndex, generated, 'fill-missing-fields-script');
      filled++;
      console.log(`  Filled: ${Object.keys(generated).join(', ')}\n`);
    } else {
      console.log('  No valid fields generated.\n');
      errors++;
    }
    await new Promise((r) => setTimeout(r, 500));
  }

  console.log('══════════════════════════════════════');
  console.log(`Done. Filled: ${filled}, Errors: ${errors}`);
  console.log('══════════════════════════════════════\n');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
