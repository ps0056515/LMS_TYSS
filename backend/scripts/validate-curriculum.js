#!/usr/bin/env node
/**
 * Curriculum validation - checks for missing required/recommended fields.
 * Run after parse-inbox: node scripts/validate-curriculum.js
 * Exit code 0 = all pass, 1 = gaps found.
 */
const { runAudit } = require('../services/auditService');

const PRIORITY = {
  codeExample: 'P1',
  keyPoints: 'P1',
  summary: 'P1',
  exercise: 'P1',
  quiz: 'P1',
  'exerciseDetail.starterCode': 'P2',
  'exerciseDetail.solutionCode': 'P2',
  exerciseDetail: 'P2',
  resources: 'P3'
};

function main() {
  const report = runAudit();
  let hasGaps = false;

  console.log('═══════════════════════════════════════════════════');
  console.log('  CURRICULUM VALIDATION (Content Standards)');
  console.log('═══════════════════════════════════════════════════\n');

  const missingReq = report.missingRequiredDetail || {};
  const missingRec = report.missingRecommendedDetail || {};

  for (const [field, items] of Object.entries(missingReq)) {
    if (items.length === 0) continue;
    hasGaps = true;
    const p = PRIORITY[field] || 'P4';
    console.log(`[${p}] ${field}: ${items.length} lessons missing\n`);
    const byTech = {};
    items.forEach((it) => {
      const t = it.skillPath || 'Unknown';
      if (!byTech[t]) byTech[t] = [];
      byTech[t].push(it);
    });
    for (const [tech, techItems] of Object.entries(byTech)) {
      console.log(`  ${tech}:`);
      techItems.slice(0, 5).forEach((it) => {
        console.log(`    - Day ${it.day} (${it.dayTitle}): ${it.lesson} [${it.lessonId}]`);
      });
      if (techItems.length > 5) console.log(`    ... and ${techItems.length - 5} more`);
      console.log('');
    }
  }

  for (const [field, items] of Object.entries(missingRec)) {
    if (items.length === 0) continue;
    hasGaps = true;
    const p = PRIORITY[field] || 'P4';
    console.log(`[${p}] ${field}: ${items.length} lessons missing\n`);
    const byTech = {};
    items.forEach((it) => {
      const t = it.skillPath || 'Unknown';
      if (!byTech[t]) byTech[t] = [];
      byTech[t].push(it);
    });
    for (const [tech, techItems] of Object.entries(byTech)) {
      console.log(`  ${tech}:`);
      techItems.slice(0, 5).forEach((it) => {
        console.log(`    - Day ${it.day} (${it.dayTitle}): ${it.lesson} [${it.lessonId}]`);
      });
      if (techItems.length > 5) console.log(`    ... and ${techItems.length - 5} more`);
      console.log('');
    }
  }

  if (!hasGaps) {
    console.log('✓ All lessons meet content standards.\n');
  } else {
    console.log('Fix P1 first, then P2, P3, P4. See CONTENT_STANDARDS.md.\n');
  }

  console.log('═══════════════════════════════════════════════════\n');
  process.exit(hasGaps ? 1 : 0);
}

main();
