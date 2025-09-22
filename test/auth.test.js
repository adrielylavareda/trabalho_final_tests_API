const request = require('supertest');
const chai = require('chai');
const expect = chai.expect;
const app = require('../src/app');

describe('Auth routes', () => {
  it('should register and return token', async () => {
    const res = await request(app)
      .post('/auth/register')
      .send({ username: 'testuser', password: 'password123' })
      .expect(201);

    expect(res.body).to.have.property('token');
    expect(res.body).to.have.property('username', 'testuser');
  });

  it('should login with correct credentials', async () => {
    await request(app).post('/auth/register').send({ username: 'u', password: 'p' });
    const res = await request(app).post('/auth/login').send({ username: 'u', password: 'p' }).expect(200);
    expect(res.body).to.have.property('token');
  });

  it('should not access protected route without token', async () => {
    await request(app).get('/items').expect(401);
  });
});
