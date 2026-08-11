const Teacher = require('../models/Teacher');

// Obtener todos los docentes
const getAll = async (req, res) => {
  try {
    const teachers = await Teacher.find().sort({ createdAt: -1 });
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener docentes', error: error.message });
  }
};

// Crear docente
const create = async (req, res) => {
  try {
    const { nombre, documento, materia, grado, correo, telefono } = req.body;

    const existe = await Teacher.findOne({ documento });
    if (existe) {
      return res.status(400).json({ mensaje: 'Ya existe un docente con ese documento' });
    }

    const teacher = await Teacher.create({ nombre, documento, materia, grado, correo, telefono });
    res.status(201).json(teacher);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear docente', error: error.message });
  }
};

// Actualizar docente
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, documento, materia, grado, correo, telefono } = req.body;

    const existe = await Teacher.findOne({ documento, _id: { $ne: id } });
    if (existe) {
      return res.status(400).json({ mensaje: 'Ese documento ya pertenece a otro docente' });
    }

    const teacher = await Teacher.findByIdAndUpdate(
      id,
      { nombre, documento, materia, grado, correo, telefono },
      { new: true }
    );

    if (!teacher) {
      return res.status(404).json({ mensaje: 'Docente no encontrado' });
    }

    res.json(teacher);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar docente', error: error.message });
  }
};

// Eliminar docente
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const teacher = await Teacher.findByIdAndDelete(id);

    if (!teacher) {
      return res.status(404).json({ mensaje: 'Docente no encontrado' });
    }

    res.json({ mensaje: 'Docente eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar docente', error: error.message });
  }
};

module.exports = { getAll, create, update, remove };