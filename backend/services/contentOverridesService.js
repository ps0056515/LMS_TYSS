/**
 * Content overrides and approval status for curriculum lessons.
 * Stores edits and approval state in content-overrides.json.
 */
const fs = require('fs');
const path = require('path');

const OVERRIDES_PATH = path.resolve(__dirname, '..', 'data', 'content-overrides.json');

function loadOverrides() {
  try {
    if (fs.existsSync(OVERRIDES_PATH)) {
      const raw = fs.readFileSync(OVERRIDES_PATH, 'utf8');
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Could not load content overrides:', e.message);
  }
  return {};
}

function saveOverrides(data) {
  const dir = path.dirname(OVERRIDES_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(OVERRIDES_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function lessonKey(day, lessonIndex) {
  return `${day}-${lessonIndex}`;
}

/**
 * Apply overrides to a lesson. Mutates lesson in place.
 */
function applyOverrides(lesson, day, lessonIndex) {
  const overrides = loadOverrides();
  const key = lessonKey(day, lessonIndex);
  const o = overrides[key];
  if (!o || !o.content) return lesson;

  const merged = { ...lesson };
  Object.keys(o.content).forEach((k) => {
    if (o.content[k] !== undefined) merged[k] = o.content[k];
  });
  merged._approvalStatus = o.status || 'pending';
  merged._approvedAt = o.approvedAt || null;
  merged._approvedBy = o.approvedBy || null;

  return merged;
}

/**
 * Apply overrides to all lessons in curriculum.
 */
function applyOverridesToCurriculum(curriculum) {
  return curriculum.map((dayData) => ({
    ...dayData,
    lessons: (dayData.lessons || []).map((les, idx) =>
      applyOverrides(les, dayData.day, idx)
    )
  }));
}

/**
 * Update lesson content override.
 */
function updateLesson(day, lessonIndex, content, userId) {
  const overrides = loadOverrides();
  const key = lessonKey(day, lessonIndex);
  overrides[key] = {
    ...(overrides[key] || {}),
    content: { ...(overrides[key]?.content || {}), ...content },
    status: overrides[key]?.status || 'pending',
    updatedAt: new Date().toISOString(),
    updatedBy: userId
  };
  saveOverrides(overrides);
  return overrides[key];
}

/**
 * Approve a lesson.
 */
function approveLesson(day, lessonIndex, userId) {
  const overrides = loadOverrides();
  const key = lessonKey(day, lessonIndex);
  overrides[key] = {
    ...(overrides[key] || {}),
    status: 'approved',
    approvedAt: new Date().toISOString(),
    approvedBy: userId
  };
  saveOverrides(overrides);
  return overrides[key];
}

/**
 * Get override for a specific lesson.
 */
function getOverride(day, lessonIndex) {
  const overrides = loadOverrides();
  return overrides[lessonKey(day, lessonIndex)] || null;
}

/**
 * Get all overrides (for admin summary).
 */
function getAllOverrides() {
  return loadOverrides();
}

module.exports = {
  loadOverrides,
  applyOverrides,
  applyOverridesToCurriculum,
  updateLesson,
  approveLesson,
  getOverride,
  getAllOverrides
};
