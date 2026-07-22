const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const request = require('supertest');
const app = require('../server');

const dataFile = path.join(__dirname, '..', 'data', 'mascotas.json');

function resetData() {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  fs.writeFileSync(dataFile, '[]');
}

test('POST y GET funcionan correctamente', async () => {
  resetData();

  const postResponse = await request(app)
    .post('/api/mascotas')
    .send({ nombre: 'Milo', rut: '12345678-9' });

  assert.equal(postResponse.status, 201);
  assert.equal(postResponse.body.nombre, 'Milo');

  const getResponse = await request(app).get('/api/mascotas');
  assert.equal(getResponse.status, 200);
  assert.equal(getResponse.body.length, 1);
  assert.equal(getResponse.body[0].nombre, 'Milo');
});

test('GET por nombre y DELETE por rut funcionan', async () => {
  resetData();
  await request(app).post('/api/mascotas').send({ nombre: 'Nube', rut: '11111111-1' });
  await request(app).post('/api/mascotas').send({ nombre: 'Luna', rut: '11111111-1' });

  const byNameResponse = await request(app).get('/api/mascotas?nombre=Nube');
  assert.equal(byNameResponse.status, 200);
  assert.equal(byNameResponse.body.nombre, 'Nube');

  const deleteResponse = await request(app).delete('/api/mascotas?rut=11111111-1');
  assert.equal(deleteResponse.status, 200);

  const remaining = await request(app).get('/api/mascotas');
  assert.equal(remaining.body.length, 0);
});
