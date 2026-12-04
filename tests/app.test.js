const request = require('supertest');
const app = require('../app');

test('GET / returns text', async () => {
  const res = await request(app).get('/');
  expect(res.status).toBe(200);
  expect(res.text).toBe('DevOps Final Project');
});

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  expect(res.body).toEqual({ status: 'ok' });
});