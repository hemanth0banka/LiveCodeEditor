const express = require('express');
const request = require('supertest');
jest.mock('jsonwebtoken', () => ({ verify: jest.fn() }));
const jwt = require('jsonwebtoken');
const validate = require('../middlewares/tokenValidator');

const app = express();
app.get('/protected', validate, (req, res) => res.json({ user: req.user }));
app.use((err, req, res, next) => res.status(err.statusCode || 500).json({ message: err.message }));

describe('tokenValidator middleware', () => {
  beforeEach(() => { jest.clearAllMocks(); process.env.securitykey = 'test-secret'; });
  test('rejects a missing bearer token', async () => {
    const response = await request(app).get('/protected');
    expect(response.status).toBe(401);
  });
  test('rejects an invalid token', async () => {
    jwt.verify.mockImplementation(() => { throw new Error('invalid'); });
    const response = await request(app).get('/protected').set('Authorization', 'Bearer bad');
    expect(response.status).toBe(401);
  });
  test('accepts a valid token and attaches the decoded user', async () => {
    jwt.verify.mockReturnValue({ id: 'user-1' });
    const response = await request(app).get('/protected').set('Authorization', 'Bearer good');
    expect(response.status).toBe(200);
    expect(response.body.user).toEqual({ id: 'user-1' });
  });
});
