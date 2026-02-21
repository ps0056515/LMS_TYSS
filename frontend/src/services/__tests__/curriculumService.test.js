/**
 * Unit tests for curriculumService.
 */

jest.mock('axios');

describe('curriculumService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('fetchCurriculum returns fallback when API fails', async () => {
    const axios = require('axios');
    axios.get.mockRejectedValue(new Error('Network error'));

    const { fetchCurriculum } = require('../curriculumService');
    const result = await fetchCurriculum();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0]).toHaveProperty('day');
    expect(result[0]).toHaveProperty('lessons');
  });

  test('fetchCurriculum returns API curriculum when successful', async () => {
    const mockCurriculum = [{ day: 99, title: 'Test', lessons: [{ id: '99-1', title: 'Test Lesson' }] }];
    const axios = require('axios');
    axios.get.mockResolvedValue({
      data: { success: true, curriculum: mockCurriculum }
    });

    const { fetchCurriculum } = require('../curriculumService');
    const result = await fetchCurriculum();
    expect(result).toEqual(mockCurriculum);
  });
});
