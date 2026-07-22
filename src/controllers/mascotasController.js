const mascotaModel = require('../models/mascotaModel');

const validarRut = (rut) => {
  const regex = /^\d{7,8}-[\dkK]$/;
  return regex.test(rut);
};

// GET /api/mascotas
const getMascotas = (req, res) => {
  const { nombre, rut } = req.query;
  const mascotas = mascotaModel.getAllMascotas();

  if (nombre) {
    const nombreLimpio = nombre.trim().toLowerCase();
    const encontrada = mascotas.find(
      (m) => m.nombre.toLowerCase() === nombreLimpio
    );

    if (!encontrada) {
      return res.status(404).json({
        error: { message: 'Mascota no encontrada', field: 'nombre' }
      });
    }
    return res.status(200).json(encontrada);
  }

  if (rut) {
    const filtradas = mascotas.filter((m) => m.rut === rut);
    return res.status(200).json(filtradas);
  }

  return res.status(200).json(mascotas);
};

// POST /api/mascotas
const createMascota = (req, res) => {
  const { nombre, rut } = req.body;

  const nombreLimpio = nombre ? nombre.trim() : '';

  if (!rut && !nombreLimpio) {
    return res.status(400).json({
      error: { message: 'Nombre y rut son obligatorios', field: 'nombre|rut' }
    });
  }

  if (!nombreLimpio) {
    return res.status(400).json({
      error: { message: 'El Nombre es obligatorio', field: 'nombre' }
    });
  }

  if (!rut) {
    return res.status(400).json({
      error: { message: 'El RUT es obligatorio', field: 'rut' }
    });
  }

  if (!validarRut(rut)) {
    return res.status(400).json({
      error: { message: 'Formato de RUT inválido', field: 'rut' }
    });
  }

  const mascotas = mascotaModel.getAllMascotas();
  const existe = mascotas.some(
    (m) => m.nombre.toLowerCase() === nombreLimpio.toLowerCase() && m.rut.toLowerCase() === rut.toLowerCase()
  );

  if (existe) {
    return res.status(400).json({
      error: { message: 'La mascota ya está registrada', field: 'nombre|rut' }
    });
  }

  const nuevaMascota = mascotaModel.createMascota(nombreLimpio, rut);
  return res.status(201).json(nuevaMascota);
};

// DELETE /api/mascotas
const deleteMascota = (req, res) => {
  const { nombre, rut } = req.query;

  if (!nombre && !rut) {
    return res.status(400).json({
      error: { message: 'Debe proporcionar un nombre o rut para eliminar', field: 'nombre|rut' }
    });
  }

  let eliminada = false;

  if (nombre) {
    eliminada = mascotaModel.deleteMascotaByNombre(nombre.trim());
  } else if (rut) {
    eliminada = mascotaModel.deleteMascotaByRut ? mascotaModel.deleteMascotaByRut(rut) : mascotaModel.deleteMascotaByNombre(rut);
  }

  if (!eliminada) {
    return res.status(404).json({
      error: { message: 'Mascota no encontrada para eliminar', field: nombre ? 'nombre' : 'rut' }
    });
  }

  return res.status(200).json({ message: 'Mascota eliminado exitosamente' });
};

module.exports = {
  getMascotas,
  createMascota,
  deleteMascota
};