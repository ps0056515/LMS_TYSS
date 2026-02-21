/**
 * Unit tests for auditService.
 */
const path = require('path');

jest.mock('../curriculumService', () => ({
  getMergedCurriculum: jest.fn()
}));

const { runAudit } = require('../auditService');
const { getMergedCurriculum } = require('../curriculumService');

describe('auditService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('runAudit returns report with required structure', () => {
    getMergedCurriculum.mockReturnValue([]);
    const report = runAudit();
    expect(report).toHaveProperty('totalDays', 0);
    expect(report).toHaveProperty('totalLessons', 0);
    expect(report).toHaveProperty('bySkillPath');
    expect(report).toHaveProperty('missingRequired');
    expect(report).toHaveProperty('missingRecommended');
    expect(report).toHaveProperty('noExercise');
    expect(report).toHaveProperty('noQuiz');
    expect(report).toHaveProperty('noResources');
    expect(report).toHaveProperty('missingRequiredByField');
    expect(report).toHaveProperty('missingRecommendedByField');
    expect(report).toHaveProperty('missingRequiredDetail');
    expect(report).toHaveProperty('missingRecommendedDetail');
    expect(report).toHaveProperty('techPreview');
  });

  test('runAudit counts days and lessons', () => {
    getMergedCurriculum.mockReturnValue([
      {
        day: 1,
        skillPath: 'Java',
        lessons: [
          { id: '1-1', title: 'L1', description: 'd', keyPoints: ['a'], summary: 's', codeExample: 'c', exercise: 'e', quiz: [{ q: 'q', options: ['a'], correct: 0 }] }
        ]
      },
      {
        day: 2,
        skillPath: 'Java',
        lessons: [
          { id: '2-1', title: 'L2', description: 'd', keyPoints: ['a'], summary: 's', codeExample: 'c', exercise: 'e', quiz: [] }
        ]
      }
    ]);
    const report = runAudit();
    expect(report.totalDays).toBe(2);
    expect(report.totalLessons).toBe(2);
    expect(report.bySkillPath['Java']).toEqual({ days: 2, lessons: 2 });
  });

  test('runAudit flags missing required fields', () => {
    getMergedCurriculum.mockReturnValue([
      {
        day: 1,
        skillPath: 'Java',
        lessons: [
          {
            id: '1-1',
            title: 'Lesson',
            description: '',
            keyPoints: [],
            summary: '',
            codeExample: '',
            exercise: '',
            quiz: []
          }
        ]
      }
    ]);
    const report = runAudit();
    expect(report.missingRequired.length).toBeGreaterThan(0);
    expect(report.missingRequiredByField['codeExample']).toBe(1);
    expect(report.missingRequiredByField['keyPoints']).toBe(1);
    expect(report.missingRequiredByField['exercise']).toBe(1);
    expect(report.missingRequiredByField['quiz']).toBe(1);
  });

  test('runAudit flags missing exerciseDetail.starterCode and solutionCode', () => {
    getMergedCurriculum.mockReturnValue([
      {
        day: 1,
        skillPath: 'Java',
        lessons: [
          {
            id: '1-1',
            title: 'L',
            description: 'd',
            keyPoints: ['a'],
            summary: 's',
            codeExample: 'c',
            exercise: 'e',
            quiz: [{ q: 'q', options: ['a'], correct: 0 }],
            exerciseDetail: {}
          }
        ]
      }
    ]);
    const report = runAudit();
    expect(report.missingRecommended.some((r) => r.field === 'exerciseDetail.starterCode')).toBe(true);
    expect(report.missingRecommended.some((r) => r.field === 'exerciseDetail.solutionCode')).toBe(true);
  });

  test('runAudit includes techPreview per skill path', () => {
    getMergedCurriculum.mockReturnValue([
      {
        day: 1,
        skillPath: 'Python',
        title: 'Day 1',
        lessons: [
          { id: '1-1', title: 'Intro', description: 'd', keyPoints: ['a'], summary: 's', codeExample: 'c', exercise: 'e', quiz: [{ q: 'q', options: ['a'], correct: 0 }] }
        ]
      }
    ]);
    const report = runAudit();
    expect(report.techPreview['Python']).toBeDefined();
    expect(report.techPreview['Python'].modules).toHaveLength(1);
    expect(report.techPreview['Python'].modules[0].day).toBe(1);
    expect(report.techPreview['Python'].modules[0].lessons[0].id).toBe('1-1');
    expect(report.techPreview['Python'].modules[0].lessons[0].title).toBe('Intro');
  });
});
