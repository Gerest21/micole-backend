const Grade = require('../models/Grade');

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

    const grades = await Grade.find(filtro).sort({ createdAt: -1 });
    res.json(grades);
  } catch (error) {
    console.error('Error en getAll grades:', error);
    res.status(500).json({ mensaje: 'Error al obtener notas', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    console.log('Body recibido en grades:', req.body);
    console.log('Usuario en grades:', req.user);
    const grade = await Grade.create(req.body);
    res.status(201).json(grade);
  } catch (error) {
    console.error('Error al crear nota:', error.message);
    res.status(500).json({ mensaje: 'Error al crear nota', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const grade = await Grade.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(grade);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar nota', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await Grade.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Nota eliminada' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar nota', error: error.message });
  }
};