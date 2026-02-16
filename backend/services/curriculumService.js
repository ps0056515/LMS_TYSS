/**
 * Curriculum service: merges v1 curriculum with parsed inbox content.
 * Parsed lessons (from content-inbox) are appended or merged by technology.
 * Applies content overrides (admin edits) when present.
 */
const fs = require('fs');
const path = require('path');
const { courseCurriculum: v1Curriculum } = require('../data/curriculum');
const { applyOverridesToCurriculum } = require('./contentOverridesService');

const PARSED_PATH = path.resolve(__dirname, '..', '..', 'content-inbox', 'output', 'parsed-curriculum.json');
const SKILL_PATH_PATH = path.resolve(__dirname, '..', 'data', 'skillPathMapping.json');

function loadParsedCurriculum() {
  try {
    if (fs.existsSync(PARSED_PATH)) {
      const raw = fs.readFileSync(PARSED_PATH, 'utf8');
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Could not load parsed curriculum:', e.message);
  }
  return [];
}

function loadSkillPathMapping() {
  try {
    if (fs.existsSync(SKILL_PATH_PATH)) {
      const raw = fs.readFileSync(SKILL_PATH_PATH, 'utf8');
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Could not load skill path mapping:', e.message);
  }
  return {};
}

/**
 * Merge v1 curriculum with parsed. Parsed days are appended.
 * v1 days: 1..N, parsed days: 100+ (to avoid collision)
 */
function getMergedCurriculum() {
  const parsed = loadParsedCurriculum();
  const skillPaths = loadSkillPathMapping();

  const merged = [...v1Curriculum];

  for (const p of parsed) {
    let technology = p.technology;
    if (p.sourceFile && /[/\\]/.test(p.sourceFile)) {
      technology = p.sourceFile.split(/[/\\]/)[0].replace(/\s+/g, '-');
    }
    const techKey = (technology || '').replace(/\s+/g, '-');
    const dayEntry = {
      day: p.day,
      week: p.week,
      title: p.title,
      technology: technology || p.technology,
      sourceFile: p.sourceFile,
      skillPath: skillPaths[technology] || skillPaths[techKey] || skillPaths[p.technology] || null,
      lessons: p.lessons || []
    };
    merged.push(dayEntry);
  }

  const sorted = merged.sort((a, b) => a.day - b.day);
  return applyOverridesToCurriculum(sorted);
}

/**
 * Get curriculum grouped by skill path.
 * Returns { skillPaths: [{ name, displayName, days, targetLevel, prerequisites }], ungrouped: [...] }
 */
function getCurriculumBySkillPath() {
  const curriculum = getMergedCurriculum();
  const mapping = loadSkillPathMapping();
  const meta = mapping._meta || {};
  const byPath = {};
  const ungrouped = [];

  for (const day of curriculum) {
    const pathName = day.skillPath || day.technology || 'Core Curriculum';
    if (!byPath[pathName]) {
      const m = meta[pathName] || {};
      byPath[pathName] = {
        name: pathName,
        days: [],
        targetLevel: m.targetLevel,
        prerequisites: m.prerequisites || []
      };
    }
    byPath[pathName].days.push(day);
  }

  const skillPaths = Object.values(byPath);
  return { skillPaths };
}

module.exports = {
  getMergedCurriculum,
  getCurriculumBySkillPath,
  loadParsedCurriculum,
  loadSkillPathMapping
};
