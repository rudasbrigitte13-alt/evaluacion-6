const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', '..', 'data', 'mascotas.json');

const getAllMascotas = () => {
  if (!fs.existsSync(dataPath)) {
    return [];
  }
  const data = fs.readFileSync(dataPath, 'utf-8');
  return data ? JSON.parse(data) : [];
};

const saveMascotas = (mascotas) => {
  fs.mkdirSync(path.dirname(dataPath), { recursive: true });
  fs.writeFileSync(dataPath, JSON.stringify(mascotas, null, 2), 'utf-8');
};

const createMascota = (nombre, rut) => {
  const mascotas = getAllMascotas();
  const nuevaMascota = { nombre, rut };
  mascotas.push(nuevaMascota);
  saveMascotas(mascotas);
  return nuevaMascota;
};

const deleteMascotaByNombre = (nombre) => {
  const mascotas = getAllMascotas();
  const index = mascotas.findIndex(
    (m) => m.nombre.toLowerCase() === nombre.toLowerCase()
  );

  if (index === -1) return false;

  mascotas.splice(index, 1);
  saveMascotas(mascotas);
  return true;
};

module.exports = {
  getAllMascotas,
  createMascota,
  deleteMascotaByNombre
};