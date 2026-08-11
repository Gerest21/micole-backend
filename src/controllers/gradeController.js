const Grade = require('../models/Grade');

// Obtener todas las notas
const getAll = async (req, res) => {
  try {
    const grades = await Grade.find().sort({ createdAt: -1 });
    res.json(grades);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener notas', error: error.message });
  }
};

// Crear nota
const create = async (req, res) => {
  try {
    const { studentId, studentNombre, materia, periodo, nota, observacion } = req.body;
    const grade = await Grade.create({ studentId, studentNombre, materia, periodo, nota, observacion });
    res.status(201).json(grade);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear nota', error: error.message });
  }
};

// Actualizar nota
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { studentId, studentNombre, materia, periodo, nota, observacion } = req.body;

    const grade = await Grade.findByIdAndUpdate(
      id,
      { studentId, studentNombre, materia, periodo, nota, observacion },
      { new: true }
    );

    if (!grade) {
      return res.status(404).json({ mensaje: 'Nota no encontrada' });
    }

    res.json(grade);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar nota', error: error.message });
  }
};

// Eliminar nota
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const grade = await Grade.findByIdAndDelete(id);

    if (!grade) {
      return res.status(404).json({ mensaje: 'Nota no encontrada' });
    }

    res.json({ mensaje: 'Nota eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar nota', error: error.message });
  }
};

module.exports = { getAll, create, update, remove };