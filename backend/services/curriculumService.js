/**
 * Curriculum service: merges v1 curriculum with parsed inbox content.
 * Parsed lessons (from content-inbox) are appended or merged by technology.
 * Applies content overrides (admin edits) when present.
 */
const fs = require('fs');
const path = require('path');
const { courseCurriculum: v1Curriculum } = require('../data/curriculum');
const { fullstackOpenCurriculum } = require('../data/fullstack-open-curriculum');
const { abdulBariDsaCurriculum } = require('../data/abdul-bari-dsa-curriculum');
const { amigoscodeJavaCurriculum } = require('../data/amigoscode-java-curriculum');
const { javaFullStackAdvancedCurriculum } = require('../data/java-fullstack-advanced-curriculum');
const { pythonFullStackAdvancedCurriculum } = require('../data/python-fullstack-advanced-curriculum');
const { awsCloudPractitionerCurriculum } = require('../data/aws-cloud-practitioner-curriculum');
const { cybersecurityFundamentalsCurriculum } = require('../data/cybersecurity-fundamentals-curriculum');
const { applyOverridesToCurriculum } = require('./contentOverridesService');

const PARSED_PATH = path.resolve(__dirname, '..', '..', 'content-inbox', 'output', 'parsed-curriculum.json');
const SKILL_PATH_PATH = path.resolve(__dirname, '..', 'data', 'skillPathMapping.json');
const TECH_CATEGORIES_PATH = path.resolve(__dirname, '..', 'data', 'technologyCategories.json');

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

  const merged = [...v1Curriculum, ...fullstackOpenCurriculum, ...abdulBariDsaCurriculum, ...amigoscodeJavaCurriculum, ...javaFullStackAdvancedCurriculum, ...pythonFullStackAdvancedCurriculum, ...awsCloudPractitionerCurriculum, ...cybersecurityFundamentalsCurriculum];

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
      chapter: p.chapter || p.title,
      chapterOrder: p.chapterOrder ?? p.day,
      technology: technology || p.technology,
      sourceFile: p.sourceFile,
      skillPath: skillPaths[technology] || skillPaths[techKey] || skillPaths[p.technology] || null,
      lessons: p.lessons || []
    };
    merged.push(dayEntry);
  }

  const ensureChapter = (d) => ({
    ...d,
    chapter: d.chapter || d.title,
    chapterOrder: d.chapterOrder ?? d.day
  });

  const sorted = merged.sort((a, b) => a.day - b.day);
  const withChapter = sorted.map(ensureChapter);
  return applyOverridesToCurriculum(withChapter);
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

function loadTechnologyCategories() {
  try {
    if (fs.existsSync(TECH_CATEGORIES_PATH)) {
      const raw = fs.readFileSync(TECH_CATEGORIES_PATH, 'utf8');
      const data = JSON.parse(raw);
      return data.categories || [];
    }
  } catch (e) {
    console.warn('Could not load technology categories:', e.message);
  }
  return [];
}

/**
 * Get curriculum grouped by technology category.
 * Returns { categories: [{ id, label, icon, tracks: [skillPath objects] }] }
 */
function getCurriculumByTechnology() {
  const { skillPaths } = getCurriculumBySkillPath();
  const categories = loadTechnologyCategories();
  const pathByName = {};
  skillPaths.forEach((sp) => { pathByName[sp.name] = sp; });

  const result = categories.map((cat) => ({
    id: cat.id,
    label: cat.label,
    icon: cat.icon || '📁',
    tracks: (cat.skillPaths || [])
      .map((name) => pathByName[name])
      .filter(Boolean)
  })).filter((cat) => cat.tracks.length > 0);

  const usedPaths = new Set();
  result.forEach((cat) => cat.tracks.forEach((t) => usedPaths.add(t.name)));
  if (skillPaths.length > usedPaths.size) {
    result.push({
      id: 'other',
      label: 'Other',
      icon: '📂',
      tracks: skillPaths.filter((sp) => !usedPaths.has(sp.name))
    });
  }
  return { categories: result };
}

module.exports = {
  getMergedCurriculum,
  getCurriculumBySkillPath,
  getCurriculumByTechnology,
  loadParsedCurriculum,
  loadSkillPathMapping
};
