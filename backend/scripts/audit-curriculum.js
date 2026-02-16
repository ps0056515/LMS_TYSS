#!/usr/bin/env node
/**
 * Content audit script - reports curriculum quality metrics for CEO review.
 * Run: node scripts/audit-curriculum.js
 */
const { runAudit } = require('../services/auditService');

const report = runAudit();

console.log('═══════════════════════════════════════════════════');
console.log('  SKILLFORGE CURRICULUM CONTENT AUDIT');
console.log('═══════════════════════════════════════════════════\n');

console.log('SUMMARY');
console.log('-------');
console.log(`Total days: ${report.totalDays}`);
console.log(`Total lessons: ${report.totalLessons}`);
console.log(`Modules with learning objectives: ${report.modulesWithObjectives}/${report.totalDays}\n`);

console.log('BY SKILL PATH');
console.log('-------------');
for (const [path, stats] of Object.entries(report.bySkillPath)) {
  console.log(`  ${path}: ${stats.days} days, ${stats.lessons} lessons`);
}

console.log('\nMISSING REQUIRED FIELDS');
console.log('----------------------');
if (Object.keys(report.missingRequiredByField || {}).length === 0) {
  console.log('  ✓ All lessons have required fields');
} else {
  for (const [field, count] of Object.entries(report.missingRequiredByField)) {
    console.log(`  ${field}: ${count} lessons`);
  }
}

console.log('\nMISSING RECOMMENDED');
console.log('-----------------------------------------------------------');
for (const [field, count] of Object.entries(report.missingRecommendedByField || {})) {
  console.log(`  ${field}: ${count} lessons`);
}

console.log('\nLESSONS WITHOUT QUIZ');
console.log('-------------------');
console.log(`  ${report.noQuiz.length} lessons`);

console.log('\nLESSONS WITHOUT EXERCISE');
console.log('------------------------');
console.log(`  ${report.noExercise.length} lessons`);

console.log('\nLESSONS WITHOUT RESOURCES');
console.log('------------------------');
console.log(`  ${report.noResources.length} lessons`);

console.log('\n═══════════════════════════════════════════════════');
console.log('  Audit complete.');
console.log('═══════════════════════════════════════════════════\n');
