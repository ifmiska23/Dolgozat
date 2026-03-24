const request = require('supertest');
const express = require('express');
const todoRoutes = require('../routes/todoRoutes');
const db = require('../config/db');

const app = express();
app.use(express.json());
app.use('/api', todoRoutes);

let createdId; 

describe('test_todos_TC01', () => {

  it('GET /api/todos - legyen 200 és legyen adat', async () => {
    const res = await request(app).get('/api/todos');

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('POST /api/todos - új feladat létrehozása', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({
        title: 'Teszt feladat',
        description: 'Teszt leírás',
        priority: 'felső'
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Teszt feladat');

    createdId = res.body.id; 
  });

  it('GET /api/todos/:id - létező feladat lekérése', async () => {
    const res = await request(app).get(`/api/todos/${createdId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(createdId);
  });

  it('PUT /api/todos/:id - prioritás módosítása', async () => {
    const res = await request(app)
      .put(`/api/todos/${createdId}`)
      .send({ priority: 'alsó' });

    expect(res.statusCode).toBe(200);
    expect(res.body.priority).toBe('alsó');
  });

  it('DELETE /api/todos/:id - törlés', async () => {
    const res = await request(app)
      .delete(`/api/todos/${createdId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Sikeres törlés');
  });

  it('GET /api/todos/:id - nem létező elem', async () => {
    const res = await request(app).get('/api/todos/999999');
    expect(res.statusCode).toBe(404);
  });

  afterAll((done) => {
    db.end(done);
  });
});