/**
 * Unit tests for validate-curriculum - verifies audit report structure expected by script.
 */
const { runAudit } = require('../../services/auditService');

jest.mock('../../services/curriculumService', () => ({
  getMergedCurriculum: jest.fn(() => [])
}));

describe('validate-curriculum inputs', () => {
  test('runAudit returns structure with missingRequiredDetail and missingRecommendedDetail', () => {
    const report = runAudit();
    expect(report).toHaveProperty('missingRequiredDetail');
    expect(report).toHaveProperty('missingRecommendedDetail');
    expect(typeof report.missingRequiredDetail).toBe('object');
    expect(typeof report.missingRecommendedDetail).toBe('object');
  });
});
