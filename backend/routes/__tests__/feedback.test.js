/**
 * Unit tests for feedback routes.
 */
const request = require('supertest');
const express = require('express');

jest.mock('../../db/database', () => ({
  prepare: jest.fn(() => ({
    run: jest.fn(),
    all: jest.fn(() => [])
  }))
}));

const feedbackRoutes = require('../feedback');

const app = express();
app.use(express.json());
app.use('/', feedbackRoutes);

describe('feedback routes', () => {
  test('POST /feedback/rating validates required fields', async () => {
    const res = await request(app)
      .post('/feedback/rating')
      .send({});
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('POST /feedback/rating accepts valid rating', async () => {
    const db = require('../../db/database');
    const mockRun = jest.fn();
    db.prepare.mockReturnValue({ run: mockRun });

    const res = await request(app)
      .post('/feedback/rating')
      .send({ day: 1, lessonIndex: 0, rating: 5 });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(mockRun).toHaveBeenCalled();
  });

  test('POST /feedback/rating rejects rating out of range', async () => {
    const res = await request(app)
      .post('/feedback/rating')
      .send({ day: 1, lessonIndex: 0, rating: 10 });
    expect(res.status).toBe(400);
  });

  test('POST /feedback/event validates required fields', async () => {
    const res = await request(app)
      .post('/feedback/event')
      .send({});
    expect(res.status).toBe(400);
  });

  test('POST /feedback/event accepts valid event', async () => {
    const db = require('../../db/database');
    const mockRun = jest.fn();
    db.prepare.mockReturnValue({ run: mockRun });

    const res = await request(app)
      .post('/feedback/event')
      .send({ day: 1, lessonIndex: 0, eventType: 'viewed' });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
