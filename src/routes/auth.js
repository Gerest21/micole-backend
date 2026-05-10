const express = require('express');
const router = express.Router();
const { registrar, login, perfil } = require('../controllers/authController');
const { proteger } = require('../middleware/authMiddleware');

// Ruta pública — Registrar usuario
router.post('/registrar', registrar);

// Ruta pública — Iniciar sesión
router.post('/login', login);

// Ruta protegida — Ver perfil
router.get('/perfil', proteger, perfil);

module.exports = router;