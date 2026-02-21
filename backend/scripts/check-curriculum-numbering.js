#!/usr/bin/env node
/**
 * Curriculum numbering check
 * Reports week/day structure per skill path and highlights gaps/oddities.
 * Run: node backend/scripts/check-curriculum-numbering.js
 */
const path = require('path');
const { getMergedCurriculum } = require('../services/curriculumService');

const curriculum = getMergedCurriculum();

// Group by skillPath
const byPath = {};
curriculum.forEach((d) => {
  const name = d.skillPath || d.technology || 'Ungrouped';
  if (!byPath[name]) byPath[name] = [];
  byPath[name].push(d);
});

console.log('=== Curriculum numbering report ===\n');

Object.entries(byPath).forEach(([pathName, days]) => {
  const sorted = [...days].sort((a, b) => a.day - b.day);
  const dayNums = sorted.map((d) => d.day);
  const weekNums = [...new Set(sorted.map((d) => d.week).filter(Boolean))].sort((a, b) => a - b);

  console.log(`\n--- ${pathName} ---`);
  console.log(`  Days: ${dayNums.join(', ')} (${dayNums.length} modules)`);
  console.log(`  Weeks: ${weekNums.join(', ')}`);
  console.log('  Display issue: Raw "Day N" shown → for learners, "Module 1, 2, 3..." is clearer');

  sorted.forEach((d, i) => {
    const ordinal = i + 1;
    const label = `Day ${d.day}`;
    const suggested = `Module ${ordinal}`;
    const same = label === suggested ? '' : `  → suggest: ${suggested}`;
    console.log(`    [${ordinal}] ${label}: ${d.title}${same}`);
  });

  // Gaps?
  const gaps = [];
  for (let i = 1; i < dayNums.length; i++) {
    if (dayNums[i] - dayNums[i - 1] > 1) {
      gaps.push(`Days ${dayNums[i - 1]}→${dayNums[i]} (gap of ${dayNums[i] - dayNums[i - 1] - 1})`);
    }
  }
  if (gaps.length) {
    console.log(`  Note: Gaps in day numbers: ${gaps.join('; ')}`);
  }
});

console.log('\n=== Summary ===');
console.log('When viewing a single track, use "Module 1, 2, 3..." instead of raw "Day N".');
console.log('Weeks can stay as-is (overall curriculum) or be hidden when track-filtered.');
