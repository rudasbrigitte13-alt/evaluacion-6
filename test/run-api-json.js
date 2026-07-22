const fs = require('fs');
const path = require('path');
const request = require('supertest');
const app = require('../server');

const specPath = path.join(__dirname, 'api.test.json');
const dataFile = path.join(__dirname, '..', 'data', 'mascotas.json');

function normalize(value) {
  if (value === undefined || value === null) return '';
  return typeof value === 'string' ? value : JSON.stringify(value);
}

function checkBodyContains(body, fragments) {
  const text = normalize(body);
  return fragments.every((fragment) => text.includes(fragment));
}

async function run() {
  const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  fs.writeFileSync(dataFile, '[]');

  console.log(`Ejecutando ${spec.meta.name}`);
  console.log(spec.meta.description);

  let failures = 0;

  for (const validation of spec.validations) {
    const { name, request: requestSpec, expect } = validation;
    const method = requestSpec.method.toLowerCase();
    const req = request(app)[method](requestSpec.path);

    if (requestSpec.body) {
      req.send(requestSpec.body).set('Accept', 'application/json');
    }

    const res = await req;
    const body = res.body;

    let ok = true;
    let message = '';

    if (expect.status !== undefined && res.status !== expect.status) {
      ok = false;
      message += ` Esperado status ${expect.status}, obtenido ${res.status}.`;
    }

    if (expect.bodyContains && !checkBodyContains(body, expect.bodyContains)) {
      ok = false;
      message += ` El cuerpo no contiene todos los fragmentos esperados: ${expect.bodyContains.join(', ')}.`;
    }

    if (expect.bodyEquals !== undefined) {
      const actual = JSON.stringify(body);
      const expected = JSON.stringify(expect.bodyEquals);
      if (actual !== expected) {
        ok = false;
        message += ` El cuerpo esperado ${expected} no coincide con el obtenido ${actual}.`;
      }
    }

    if (ok) {
      console.log(`✔ ${name}`);
    } else {
      failures += 1;
      console.error(`✖ ${name}:${message}`);
    }
  }

  if (failures > 0) {
    console.error(`${failures} comprobación(es) fallaron.`);
    process.exit(1);
  }

  console.log('Todas las comprobaciones pasaron.');
}

run().catch((error) => {
  console.error('Error al ejecutar las comprobaciones:', error);
  process.exit(1);
});
