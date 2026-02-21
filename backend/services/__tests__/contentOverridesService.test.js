/**
 * Unit tests for contentOverridesService.
 */
const fs = require('fs');

let savedData = {};

jest.mock('fs', () => ({
  existsSync: jest.fn(),
  readFileSync: jest.fn(),
  writeFileSync: jest.fn(),
  mkdirSync: jest.fn()
}));

const { loadOverrides, applyOverrides, applyOverridesToCurriculum } = require('../contentOverridesService');

describe('contentOverridesService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    savedData = {};
    fs.existsSync.mockReturnValue(true);
    fs.readFileSync.mockImplementation(() => JSON.stringify(savedData));
    fs.writeFileSync.mockImplementation((_path, data) => {
      savedData = JSON.parse(data);
    });
  });

  test('loadOverrides returns empty object when file does not exist', () => {
    fs.existsSync.mockReturnValue(false);
    const overrides = loadOverrides();
    expect(overrides).toEqual({});
  });

  test('loadOverrides returns parsed JSON when file exists', () => {
    savedData = { '1-0': { content: { summary: 'test' } } };
    fs.readFileSync.mockReturnValue(JSON.stringify(savedData));
    const overrides = loadOverrides();
    expect(overrides['1-0']).toEqual({ content: { summary: 'test' } });
  });

  test('applyOverrides returns lesson unchanged when no override', () => {
    savedData = {};
    fs.readFileSync.mockReturnValue('{}');
    const lesson = { title: 'Original' };
    const result = applyOverrides(lesson, 1, 0);
    expect(result).toEqual(lesson);
  });

  test('applyOverrides merges override content into lesson', () => {
    savedData = {
      '1-0': {
        content: { summary: 'Override summary', keyPoints: ['A', 'B'] },
        status: 'approved'
      }
    };
    fs.readFileSync.mockReturnValue(JSON.stringify(savedData));
    const lesson = { title: 'Original', summary: 'Original summary' };
    const result = applyOverrides(lesson, 1, 0);
    expect(result.summary).toBe('Override summary');
    expect(result.keyPoints).toEqual(['A', 'B']);
    expect(result._approvalStatus).toBe('approved');
  });

  test('applyOverridesToCurriculum applies to all lessons', () => {
    savedData = { '1-0': { content: { codeExample: 'new code' } } };
    fs.readFileSync.mockReturnValue(JSON.stringify(savedData));
    const curriculum = [
      { day: 1, lessons: [{ id: '1-1', codeExample: 'old' }] }
    ];
    const result = applyOverridesToCurriculum(curriculum);
    expect(result[0].lessons[0].codeExample).toBe('new code');
  });
});
