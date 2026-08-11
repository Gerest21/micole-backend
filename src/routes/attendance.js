const express = require('express');
const router = express.Router();
const { getAll, create, update, remove } = require('../controllers/attendanceController');
const { proteger } = require('../middleware/authMiddleware');

// Todas las rutas requieren autenticación
router.get('/', proteger, getAll);
router.post('/', proteger, create);
router.put('/:id', proteger, update);
router.delete('/:id', proteger, remove);

module.exports = router;