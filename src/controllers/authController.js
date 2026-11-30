const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generarToken = (user) => {
  return jwt.sign(
    { id: user._id, rol: user.rol, studentId: user.studentId, teacherId: user.teacherId },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );
};

exports.registrar = async (req, res) => {
  try {
    const { nombre, email, password, rol, studentId, teacherId } = req.body;
    const existe = await User.findOne({ email });
    if (existe) return res.status(400).json({ mensaje: 'El correo ya está registrado' });

    const user = await User.create({ nombre, email, password, rol, studentId: studentId || null, teacherId: teacherId || null });
    const token = generarToken(user);
    res.status(201).json({ token, rol: user.rol, nombre: user.nombre, studentId: user.studentId, teacherId: user.teacherId });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al registrar', error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ mensaje: 'Credenciales inválidas' });

    const valido = await user.compararPassword(password);
    if (!valido) return res.status(400).json({ mensaje: 'Credenciales inválidas' });

    const token = generarToken(user);
    res.json({ token, rol: user.rol, nombre: user.nombre, studentId: user.studentId, teacherId: user.teacherId });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión', error: error.message });
  }
};

exports.perfil = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener perfil' });
  }
};