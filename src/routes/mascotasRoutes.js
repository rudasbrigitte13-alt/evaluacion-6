const express = require('express');
const router = express.Router();
const mascotasController = require('../controllers/mascotasController');

router.get('/', mascotasController.getMascotas);
router.post('/', mascotasController.createMascota);
router.delete('/', mascotasController.deleteMascota);

module.exports = router;