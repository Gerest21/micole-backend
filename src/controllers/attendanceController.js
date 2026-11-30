const Attendance = require('../models/Attendance');

exports.getAll = async (req, res) => {
  try {
    let filtro = {};

    if (req.user.rol === 'estudiante' && req.user.studentId) {
      filtro = { studentId: req.user.studentId };
    } else if (req.user.rol === 'docente' && req.user.teacherId) {
      const Teacher = require('../models/Teacher');
      const Student = require('../models/Student');
      const teacher = await Teacher.findById(req.user.teacherId);
      if (teacher && teacher.grados && teacher.grados.length > 0) {
        const students = await Student.find({ grado: { $in: teacher.grados } });
        const studentIds = students.map((s) => s._id);
        filtro = { studentId: { $in: studentIds } };
      }
    }

    const records = await Attendance.find(filtro).sort({ createdAt: -1 });
    res.json(records);
  } catch (error) {
    console.error('Error en getAll attendance:', error);
    res.status(500).json({ mensaje: 'Error al obtener asistencias', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    console.log('Body recibido:', req.body);
    console.log('Usuario:', req.user);
    const existe = await Attendance.findOne({
      studentId: req.body.studentId,
      fecha: req.body.fecha
    });
    if (existe) return res.status(400).json({ mensaje: 'Ya existe un registro para ese estudiante en esa fecha' });

    const attendance = await Attendance.create(req.body);
    res.status(201).json(attendance);
  } catch (error) {
    console.error('Error al crear asistencia:', error);
    res.status(500).json({ mensaje: 'Error al registrar asistencia', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar asistencia', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await Attendance.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Registro eliminado' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar asistencia', error: error.message });
  }
};