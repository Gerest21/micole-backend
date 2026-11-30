const Teacher = require('../models/Teacher');
const User = require('../models/User');

const getAll = async (req, res) => {
  try {
    const teachers = await Teacher.find().sort({ createdAt: -1 });
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener docentes', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const { nombre, documento, materia, grados, correo, telefono } = req.body;
    const existe = await Teacher.findOne({ documento });
    if (existe) return res.status(400).json({ mensaje: 'Ya existe un docente con ese documento' });

    const teacher = await Teacher.create({
      nombre,
      documento,
      materia,
      grados: Array.isArray(grados) ? grados : [],
      correo,
      telefono,
    });

    const usuarioExiste = await User.findOne({ email: correo });
    if (!usuarioExiste && correo) {
      await User.create({
        nombre,
        email: correo,
        password: documento,
        rol: 'docente',
        teacherId: teacher._id,
      });
    }

    res.status(201).json(teacher);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear docente', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('Body recibido en update teacher:', req.body); // ← agrega esta línea
    const { nombre, documento, materia, grados, correo, telefono } = req.body;

    const existe = await Teacher.findOne({ documento, _id: { $ne: id } });
    if (existe) return res.status(400).json({ mensaje: 'Ese documento ya pertenece a otro docente' });

    const teacher = await Teacher.findByIdAndUpdate(
      id,
      { nombre, documento, materia, grados: Array.isArray(grados) ? grados : [], correo, telefono },
      { new: true }
    );
    if (!teacher) return res.status(404).json({ mensaje: 'Docente no encontrado' });

    const usuario = await User.findOne({ teacherId: id });
    if (usuario) {
      usuario.nombre = nombre;
      usuario.email = correo;
      usuario.password = documento;
      await usuario.save();
    }

    res.json(teacher);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar docente', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const teacher = await Teacher.findById(id);
    if (!teacher) return res.status(404).json({ mensaje: 'Docente no encontrado' });

    await User.findOneAndDelete({ teacherId: id });
    await Teacher.findByIdAndDelete(id);

    res.json({ mensaje: 'Docente eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar docente', error: error.message });
  }
};

module.exports = { getAll, create, update, remove };