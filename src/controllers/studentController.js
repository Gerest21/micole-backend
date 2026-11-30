const Student = require('../models/Student');
const User = require('../models/User');

// Obtener todos los estudiantes
const getAll = async (req, res) => {
  try {
    let filtro = {};
  if (req.user.rol === 'docente' && req.user.teacherId) {
  const Teacher = require('../models/Teacher');
  const teacher = await Teacher.findById(req.user.teacherId);
  if (teacher && teacher.grados && teacher.grados.length > 0) {
    filtro = { grado: { $in: teacher.grados } };
  }
}
    const students = await Student.find(filtro).sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener estudiantes', error: error.message });
  }
};

// Crear estudiante y su usuario automáticamente
const create = async (req, res) => {
  try {
    const { nombre, documento, grado, correo, telefono } = req.body;

    const existe = await Student.findOne({ documento });
    if (existe) {
      return res.status(400).json({ mensaje: 'Ya existe un estudiante con ese documento' });
    }

    const student = await Student.create({ nombre, documento, grado, correo, telefono });

    const usuarioExiste = await User.findOne({ email: correo });
    if (!usuarioExiste) {
      await User.create({
        nombre,
        email: correo,
        password: documento,
        rol: 'estudiante',
        studentId: student._id
      });
    }

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear estudiante', error: error.message });
  }
};

// Actualizar estudiante y sincronizar su usuario
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, documento, grado, correo, telefono } = req.body;

    const existe = await Student.findOne({ documento, _id: { $ne: id } });
    if (existe) {
      return res.status(400).json({ mensaje: 'Ese documento ya pertenece a otro estudiante' });
    }

   const student = await Student.findByIdAndUpdate(id, { nombre, documento, grado, correo, telefono }, { returnDocument: 'after' });

    if (!student) {
      return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
    }

    // Sincronizar usuario asociado
    const usuario = await User.findOne({ studentId: id });
    if (usuario) {
      usuario.nombre = nombre;
      usuario.email = correo;
      if (usuario.passwordPlain !== documento) {
        usuario.password = documento;
      }
      await usuario.save();
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar estudiante', error: error.message });
  }
};

// Eliminar estudiante y su usuario
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
    }

    // Eliminar usuario asociado
    await User.findOneAndDelete({ studentId: id });

    res.json({ mensaje: 'Estudiante eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar estudiante', error: error.message });
  }
};

module.exports = { getAll, create, update, remove };