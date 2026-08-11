const Attendance = require('../models/Attendance');

// Obtener todos los registros de asistencia
const getAll = async (req, res) => {
  try {
    const records = await Attendance.find().sort({ createdAt: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener asistencias', error: error.message });
  }
};

// Crear registro de asistencia
const create = async (req, res) => {
  try {
    const { studentId, studentNombre, fecha, estado, observacion } = req.body;

    const existe = await Attendance.findOne({ studentId, fecha });
    if (existe) {
      return res.status(400).json({ mensaje: 'Ya existe un registro para ese estudiante en esa fecha' });
    }

    const record = await Attendance.create({ studentId, studentNombre, fecha, estado, observacion });
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear asistencia', error: error.message });
  }
};

// Actualizar registro de asistencia
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { studentId, studentNombre, fecha, estado, observacion } = req.body;

    const record = await Attendance.findByIdAndUpdate(
      id,
      { studentId, studentNombre, fecha, estado, observacion },
      { new: true }
    );

    if (!record) {
      return res.status(404).json({ mensaje: 'Registro no encontrado' });
    }

    res.json(record);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar asistencia', error: error.message });
  }
};

// Eliminar registro de asistencia
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const record = await Attendance.findByIdAndDelete(id);

    if (!record) {
      return res.status(404).json({ mensaje: 'Registro no encontrado' });
    }

    res.json({ mensaje: 'Registro eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar asistencia', error: error.message });
  }
};

module.exports = { getAll, create, update, remove };