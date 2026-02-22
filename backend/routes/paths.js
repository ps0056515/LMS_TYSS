/**
 * GET /api/paths - Career paths + Browse by technology (Option A for /paths page)
 */
const express = require('express');
const path = require('path');
const fs = require('fs');
const router = express.Router();
const { getMergedCurriculum, getCurriculumByTechnology } = require('../services/curriculumService');

const JOB_SKILLS_PATH = path.join(__dirname, '..', 'data', 'jobSkillsMapping.json');

function loadJobSkillsMapping() {
  try {
    if (fs.existsSync(JOB_SKILLS_PATH)) {
      const data = JSON.parse(fs.readFileSync(JOB_SKILLS_PATH, 'utf8'));
      return data;
    }
  } catch (e) {
    console.warn('Could not load job skills mapping:', e.message);
  }
  return {};
}

/** Build a lookup: lessonId (e.g. "1-1") -> { day, lessonIndex, skillPath } */
function buildLessonLookup(curriculum) {
  const lookup = {};
  for (const d of curriculum) {
    const skillPath = d.skillPath || d.technology || 'Core Curriculum';
    (d.lessons || []).forEach((les, idx) => {
      const id = `${d.day}-${idx}`;
      lookup[id] = { day: d.day, lessonIndex: idx, skillPath };
    });
  }
  return lookup;
}

/** Career path icons by role */
const CAREER_ICONS = {
  'Java Full Stack Developer': '☕',
  'Python Full Stack Developer': '🐍',
  'Frontend Engineer': '⚛️',
  'DevOps Engineer': '☁️',
  'Cloud Architect': '☁️',
  'AI/ML Engineer': '🤖'
};

router.get('/', (req, res) => {
  try {
    const curriculum = getMergedCurriculum();
    const lessonLookup = buildLessonLookup(curriculum);
    const jobMapping = loadJobSkillsMapping();

    // Build career paths from jobSkillsMapping (exclude _comment, etc.)
    const careerPaths = [];
    for (const [roleName, lessonIds] of Object.entries(jobMapping)) {
      if (roleName.startsWith('_') || !Array.isArray(lessonIds)) continue;

      const lessons = lessonIds
        .map((id) => lessonLookup[id])
        .filter(Boolean);

      const lessonCount = lessons.length;
      if (lessonCount === 0) continue;

      const first = lessons[0];
      const estimatedWeeks = Math.max(1, Math.ceil(lessonCount / 5));

      careerPaths.push({
        id: roleName.replace(/\s+/g, '-').toLowerCase(),
        name: roleName,
        icon: CAREER_ICONS[roleName] || '💼',
        lessonCount,
        estimatedWeeks,
        primarySkillPath: first.skillPath,
        startDay: first.day,
        startLesson: first.lessonIndex,
        description: `Become job-ready as a ${roleName}. ${lessonCount} core lessons mapped to this role.`
      });
    }

    // Browse by technology (from curriculum service)
    const { categories } = getCurriculumByTechnology();

    res.json({
      success: true,
      careerPaths,
      categories: categories.map((cat) => ({
        id: cat.id,
        label: cat.label,
        icon: cat.icon,
        tracks: (cat.tracks || []).map((t) => ({
          name: t.name,
          days: t.days,
          lessonCount: (t.days || []).reduce((acc, d) => acc + (d.lessons?.length || 0), 0),
          targetLevel: t.targetLevel,
          prerequisites: t.prerequisites || []
        }))
      }))
    });
  } catch (err) {
    console.error('Paths API error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
