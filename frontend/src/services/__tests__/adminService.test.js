/**
 * Unit tests for adminService (parseJsonResponse and API helpers).
 */

const originalFetch = global.fetch;

describe('adminService', () => {
  afterEach(() => {
    global.fetch = originalFetch;
  });

  test('parseJsonResponse throws clear error when HTML is returned', async () => {
    jest.resetModules();
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'text/html' },
      text: () => Promise.resolve('<!DOCTYPE html><html></html>')
    });

    const adminService = require('../adminService');
    await expect(adminService.getAudit()).rejects.toThrow('API returned HTML');
  });

  test('parseJsonResponse throws on invalid JSON', async () => {
    jest.resetModules();
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      text: () => Promise.resolve('not valid json {{{')
    });

    const adminService = require('../adminService');
    await expect(adminService.getAudit()).rejects.toThrow('Invalid API response');
  });

  test('getAudit returns data on success', async () => {
    jest.resetModules();
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      text: () => Promise.resolve(JSON.stringify({ success: true, report: { totalLessons: 10 } }))
    });

    const adminService = require('../adminService');
    const data = await adminService.getAudit();
    expect(data.report.totalLessons).toBe(10);
  });

  test('getAudit throws on !res.ok with error message', async () => {
    jest.resetModules();
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      headers: { get: () => 'application/json' },
      text: () => Promise.resolve(JSON.stringify({ success: false, error: 'Unauthorized' }))
    });

    const adminService = require('../adminService');
    await expect(adminService.getAudit()).rejects.toThrow('Unauthorized');
  });
});
