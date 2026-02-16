const express = require('express');
const router = express.Router();
const { getMergedCurriculum, getCurriculumBySkillPath } = require('../services/curriculumService');

/**
 * GET /api/lessons - Get full curriculum (v1 + parsed inbox content, merged with skill paths)
 * Query: ?skillPath=Java Full Stack - filter by skill path
 * Query: ?groupBy=skillPath - return grouped by skill path
 */
router.get('/lessons', (req, res) => {
  try {
    const { skillPath, groupBy } = req.query;
    if (groupBy === 'skillPath') {
      const { skillPaths } = getCurriculumBySkillPath();
      return res.json({ success: true, skillPaths });
    }
    let curriculum = getMergedCurriculum();
    if (skillPath) {
      curriculum = curriculum.filter(
        (d) => (d.skillPath && d.skillPath === skillPath) || (d.technology && d.technology === skillPath)
      );
    }
    res.json({ success: true, curriculum });
  } catch (error) {
    console.error('Lessons error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/lessons/:day/:lesson - Get specific lesson
 */
router.get('/lessons/:day/:lesson', (req, res) => {
  try {
    const day = parseInt(req.params.day, 10);
    const lesson = parseInt(req.params.lesson, 10);
    const curriculum = getMergedCurriculum();
    const dayData = curriculum.find(d => d.day === day);
    if (!dayData) {
      return res.status(404).json({ success: false, error: 'Day not found' });
    }

    const lessonData = dayData.lessons[lesson];
    if (!lessonData) {
      return res.status(404).json({ success: false, error: 'Lesson not found' });
    }

    res.json({
      success: true,
      day: dayData,
      lesson: lessonData,
      lessonIndex: lesson
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
