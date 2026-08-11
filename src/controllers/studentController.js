const Student = require('../models/Student');

// Obtener todos los estudiantes
const getAll = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener estudiantes', error: error.message });
  }
};

// Crear estudiante
const create = async (req, res) => {
  try {
    const { nombre, documento, grado, correo, telefono } = req.body;

    const existe = await Student.findOne({ documento });
    if (existe) {
      return res.status(400).json({ mensaje: 'Ya existe un estudiante con ese documento' });
    }

    const student = await Student.create({ nombre, documento, grado, correo, telefono });
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear estudiante', error: error.message });
  }
};

// Actualizar estudiante
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, documento, grado, correo, telefono } = req.body;

    const existe = await Student.findOne({ documento, _id: { $ne: id } });
    if (existe) {
      return res.status(400).json({ mensaje: 'Ese documento ya pertenece a otro estudiante' });
    }

    const student = await Student.findByIdAndUpdate(
      id,
      { nombre, documento, grado, correo, telefono },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar estudiante', error: error.message });
  }
};

// Eliminar estudiante
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
    }

    res.json({ mensaje: 'Estudiante eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar estudiante', error: error.message });
  }
};

module.exports = { getAll, create, update, remove };