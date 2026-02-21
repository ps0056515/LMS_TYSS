const express = require('express');
const router = express.Router();
const { getMergedCurriculum, getCurriculumBySkillPath, getCurriculumByTechnology } = require('../services/curriculumService');

const path = require('path');
const fs = require('fs');
const SCHEDULE_PATH = path.resolve(__dirname, '..', 'data', 'lessonSchedule.json');

function loadSchedule() {
  try {
    if (fs.existsSync(SCHEDULE_PATH)) {
      const raw = fs.readFileSync(SCHEDULE_PATH, 'utf8');
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Could not load lesson schedule:', e.message);
  }
  return {};
}

/**
 * GET /api/lessons/today - Get today's scheduled lessons (for "Today's Class").
 * Query: ?date=2026-02-17 (optional, defaults to today)
 */
router.get('/today', (req, res) => {
  try {
    const dateStr = req.query.date || new Date().toISOString().slice(0, 10);
    const schedule = loadSchedule();
    const items = schedule[dateStr] || [];
    const { skillPaths } = getCurriculumBySkillPath();
    const pathByName = {};
    skillPaths.forEach((sp) => { pathByName[sp.name] = sp; });
    const enriched = items.map((item) => {
      const sp = pathByName[item.skillPath];
      const dayData = sp?.days?.find((d) => d.day === item.day);
      const lesson = dayData?.lessons?.[item.lessonIndex];
      return {
        ...item,
        dayTitle: dayData?.title,
        lessonTitle: lesson?.title,
        chapter: dayData?.chapter || dayData?.title
      };
    });
    res.json({ success: true, date: dateStr, lessons: enriched });
  } catch (error) {
    console.error('Today lessons error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/lessons/syllabus - Get syllabus (chapters + lessons) for a track. For "View Syllabus" preview.
 * Query: ?skillPath=Java Full Stack
 */
router.get('/syllabus', (req, res) => {
  try {
    const { skillPath } = req.query;
    const curriculum = getMergedCurriculum();
    const filtered = skillPath
      ? curriculum.filter(
          (d) => (d.skillPath || d.technology) === skillPath
        )
      : curriculum;
    const chapters = filtered.map((d) => ({
      day: d.day,
      chapter: d.chapter || d.title,
      chapterOrder: d.chapterOrder ?? d.day,
      title: d.title,
      lessons: (d.lessons || []).map((les, idx) => ({
        day: d.day,
        lessonIndex: idx,
        title: les.title,
        duration: les.duration,
        topic: les.topic
      }))
    }));
    res.json({ success: true, chapters });
  } catch (error) {
    console.error('Syllabus error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/lessons - Get full curriculum (v1 + parsed inbox content, merged with skill paths)
 * Query: ?skillPath=Java Full Stack - filter by skill path
 * Query: ?groupBy=skillPath - return grouped by skill path
 * Query: ?groupBy=technology - return grouped by technology category
 */
router.get('/', (req, res) => {
  try {
    const { skillPath, groupBy } = req.query;
    if (groupBy === 'technology') {
      const { categories } = getCurriculumByTechnology();
      return res.json({ success: true, categories });
    }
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
router.get('/:day/:lesson', (req, res) => {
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
