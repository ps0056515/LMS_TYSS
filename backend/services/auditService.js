/**
 * Curriculum audit service - content quality metrics for admin dashboard.
 */
const { getMergedCurriculum } = require('./curriculumService');

const REQUIRED_LESSON_FIELDS = [
  'id', 'title', 'description', 'keyPoints', 'summary', 'codeExample', 'exercise', 'quiz'
];

function runAudit() {
  const courseCurriculum = getMergedCurriculum();
  const report = {
    totalDays: 0,
    totalLessons: 0,
    bySkillPath: {},
    techPreview: {},
    missingRequired: [],
    missingRecommended: [],
    noExercise: [],
    noQuiz: [],
    noResources: [],
    modulesWithObjectives: 0,
    missingRequiredByField: {},
    missingRecommendedByField: {},
    missingRequiredDetail: {},
    missingRecommendedDetail: {}
  };

  for (const day of courseCurriculum) {
    report.totalDays++;
    const pathName = day.skillPath || day.technology || 'Unknown';
    if (!report.bySkillPath[pathName]) {
      report.bySkillPath[pathName] = { days: 0, lessons: 0 };
    }
    report.bySkillPath[pathName].days++;

    if (!report.techPreview[pathName]) {
      report.techPreview[pathName] = { modules: [] };
    }
    const modules = (day.lessons || []).map((l, i) => ({
      id: l.id || `${day.day}-${i}`,
      title: l.title
    }));
    report.techPreview[pathName].modules.push({
      day: day.day,
      title: day.title,
      lessons: modules
    });

    if (day.learningObjectives?.length) report.modulesWithObjectives++;

    for (let i = 0; i < (day.lessons || []).length; i++) {
      const lesson = day.lessons[i];
      report.totalLessons++;
      report.bySkillPath[pathName].lessons++;

      const lessonId = lesson.id || `${day.day}-${i}`;
      const itemMeta = { lessonId, lesson: lesson.title, skillPath: pathName, day: day.day, dayTitle: day.title };

      for (const field of REQUIRED_LESSON_FIELDS) {
        const val = lesson[field];
        if (val === undefined || val === null ||
            (Array.isArray(val) && val.length === 0) ||
            (typeof val === 'string' && !val.trim())) {
          report.missingRequired.push({ ...itemMeta, field });
          report.missingRequiredByField[field] = (report.missingRequiredByField[field] || 0) + 1;
          if (!report.missingRequiredDetail[field]) report.missingRequiredDetail[field] = [];
          report.missingRequiredDetail[field].push(itemMeta);
        }
      }

      if (!lesson.exerciseDetail) {
        report.missingRecommended.push({ ...itemMeta, field: 'exerciseDetail' });
        report.missingRecommendedByField.exerciseDetail = (report.missingRecommendedByField.exerciseDetail || 0) + 1;
        if (!report.missingRecommendedDetail.exerciseDetail) report.missingRecommendedDetail.exerciseDetail = [];
        report.missingRecommendedDetail.exerciseDetail.push(itemMeta);
      } else {
        if (!lesson.exerciseDetail.starterCode) {
          report.missingRecommended.push({ ...itemMeta, field: 'exerciseDetail.starterCode' });
          report.missingRecommendedByField['exerciseDetail.starterCode'] = (report.missingRecommendedByField['exerciseDetail.starterCode'] || 0) + 1;
          if (!report.missingRecommendedDetail['exerciseDetail.starterCode']) report.missingRecommendedDetail['exerciseDetail.starterCode'] = [];
          report.missingRecommendedDetail['exerciseDetail.starterCode'].push(itemMeta);
        }
        if (!lesson.exerciseDetail.solutionCode) {
          report.missingRecommended.push({ ...itemMeta, field: 'exerciseDetail.solutionCode' });
          report.missingRecommendedByField['exerciseDetail.solutionCode'] = (report.missingRecommendedByField['exerciseDetail.solutionCode'] || 0) + 1;
          if (!report.missingRecommendedDetail['exerciseDetail.solutionCode']) report.missingRecommendedDetail['exerciseDetail.solutionCode'] = [];
          report.missingRecommendedDetail['exerciseDetail.solutionCode'].push(itemMeta);
        }
      }
      if (!(lesson.resources?.length)) report.noResources.push({ lessonId, lesson: lesson.title, skillPath: pathName, day: day.day });
      if (!(lesson.quiz?.length)) report.noQuiz.push({ lessonId, lesson: lesson.title, skillPath: pathName, day: day.day });
      if (!lesson.exercise) report.noExercise.push({ lessonId, lesson: lesson.title, skillPath: pathName, day: day.day });
    }
  }

  return report;
}

module.exports = { runAudit };
