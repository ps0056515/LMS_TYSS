#!/usr/bin/env node
/**
 * Check resource URLs in curriculum for broken links.
 * Uses HEAD requests; reports 4xx, 5xx, and fetch failures.
 *
 * Usage:
 *   node scripts/check-resource-links.js
 *   node scripts/check-resource-links.js --limit 10    # Check first 10 only
 *   node scripts/check-resource-links.js --verbose    # Show all results
 */
const { getMergedCurriculum } = require('../services/curriculumService');

function extractResourceUrls(curriculum) {
  const urls = [];
  for (const day of curriculum) {
    for (let i = 0; i < (day.lessons || []).length; i++) {
      const lesson = day.lessons[i];
      const lessonId = lesson.id || `${day.day}-${i}`;
      for (const res of lesson.resources || []) {
        if (res.url && res.url.startsWith('http')) {
          urls.push({
            url: res.url,
            title: res.title,
            lessonId,
            lessonTitle: lesson.title,
            day: day.day,
            skillPath: day.skillPath || day.technology || 'Unknown'
          });
        }
      }
    }
  }
  return urls;
}

async function checkUrl(item) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    const res = await fetch(item.url, {
      method: 'HEAD',
      signal: controller.signal,
      redirect: 'follow',
      headers: { 'User-Agent': 'SkillForge-LinkChecker/1.0' }
    });
    clearTimeout(timeout);
    return { ...item, status: res.status, ok: res.ok };
  } catch (err) {
    return { ...item, status: null, ok: false, error: err.message };
  }
}

async function main() {
  const args = process.argv.slice(2);
  const limitIdx = args.indexOf('--limit');
  const limit = limitIdx >= 0 ? parseInt(args[limitIdx + 1], 10) : Infinity;
  const verbose = args.includes('--verbose');

  const curriculum = getMergedCurriculum();
  const urls = extractResourceUrls(curriculum);
  const toCheck = urls.slice(0, limit);

  console.log('\n═══════════════════════════════════════════════════');
  console.log('  RESOURCE LINK CHECKER');
  console.log('═══════════════════════════════════════════════════\n');
  console.log(`Total resource URLs: ${urls.length}`);
  console.log(`Checking: ${toCheck.length}\n`);

  const results = [];
  for (let i = 0; i < toCheck.length; i++) {
    process.stdout.write(`[${i + 1}/${toCheck.length}] ${toCheck[i].url.slice(0, 60)}... `);
    const r = await checkUrl(toCheck[i]);
    results.push(r);
    if (r.ok) {
      console.log(`${r.status} OK`);
    } else {
      console.log(r.status ? `${r.status} FAIL` : `ERR: ${r.error}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }

  const broken = results.filter((r) => !r.ok);
  const ok = results.filter((r) => r.ok);

  console.log('\n───────────────────────────────────────────────────');
  console.log(`Summary: ${ok.length} OK, ${broken.length} broken/failed\n`);

  if (broken.length > 0) {
    console.log('Broken or failed URLs:\n');
    for (const b of broken) {
      console.log(`  [${b.lessonId}] ${b.title}`);
      console.log(`    ${b.url}`);
      console.log(`    Status: ${b.status || b.error}\n`);
    }
  }

  if (verbose && ok.length > 0) {
    console.log('OK URLs:');
    for (const o of ok) {
      console.log(`  ${o.status} ${o.url}`);
    }
  }

  console.log('═══════════════════════════════════════════════════\n');
  process.exit(broken.length > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
