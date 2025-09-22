const request = require('supertest');
const chai = require('chai');
const expect = chai.expect;
const app = require('../src/app');

describe('Items (protected)', () => {
  let token;

  beforeEach(async () => {
    const reg = await request(app).post('/auth/register').send({ username: 'owner', password: 'pass' });
    token = reg.body.token;
  });

  it('should create, list, update and delete items', async () => {
    const create = await request(app)
      .post('/items')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Meu Item', description: 'descr' })
      .expect(201);

    expect(create.body).to.include({ name: 'Meu Item', description: 'descr' });

    const list = await request(app).get('/items').set('Authorization', `Bearer ${token}`).expect(200);
    expect(list.body).to.be.an('array').with.lengthOf(1);

    const id = create.body.id;
    await request(app)
      .put(`/items/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Alterado' })
      .expect(200);

    const get = await request(app).get(`/items/${id}`).set('Authorization', `Bearer ${token}`).expect(200);
    expect(get.body).to.have.property('name', 'Alterado');

    await request(app).delete(`/items/${id}`).set('Authorization', `Bearer ${token}`).expect(200);

    await request(app).get(`/items/${id}`).set('Authorization', `Bearer ${token}`).expect(404);
  });
});
