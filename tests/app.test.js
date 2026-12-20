import assert from 'node:assert/strict';
import request from 'supertest';
import app, { pool } from '../app.js';

describe('API', function () {
  after(() => pool.end());

  it('GET / returns a welcome message', async function () {
    const res = await request(app).get('/').expect('Content-Type', /json/).expect(200);
    assert.equal(res.body.message, 'Welcome to the DevOps Automation API');
  });

  it('GET /health reports the database as up', async function () {
    const res = await request(app).get('/health').expect(200);
    assert.deepEqual(res.body, { status: 'ok', database: 'up' });
  });

  it('GET /post returns the seeded posts', async function () {
    const res = await request(app).get('/post').expect('Content-Type', /json/).expect(200);
    assert.ok(Array.isArray(res.body));
    assert.ok(res.body.length >= 3);
    assert.equal(res.body[0].title, 'First post');
  });
});
