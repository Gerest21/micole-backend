const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Genera un token JWT con el id y rol del usuario
const generarToken = (id, rol) => {
  return jwt.sign({ id, rol }, process.env.JWT_SECRET, { expiresIn: '8h' });
};

// Registrar usuario nuevo
const registrar = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    // Verifica si el email ya existe
    const existe = await User.findOne({ email });
    if (existe) {
      return res.status(400).json({ mensaje: 'El email ya está registrado' });
    }

    const usuario = await User.create({ nombre, email, password, rol });

    res.status(201).json({
      mensaje: 'Usuario creado correctamente',
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
      },
      token: generarToken(usuario._id, usuario.rol),
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al registrar usuario', error: error.message });
  }
};

// Iniciar sesión
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Busca el usuario por email
    const usuario = await User.findOne({ email });
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Email o contraseña incorrectos' });
    }

    // Verifica si el usuario está activo
    if (!usuario.activo) {
      return res.status(401).json({ mensaje: 'Usuario inactivo, contacta al administrador' });
    }

    // Compara la contraseña
    const passwordCorrecta = await usuario.compararPassword(password);
    if (!passwordCorrecta) {
      return res.status(401).json({ mensaje: 'Email o contraseña incorrectos' });
    }

    res.json({
      mensaje: 'Login exitoso',
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
      },
      token: generarToken(usuario._id, usuario.rol),
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión', error: error.message });
  }
};

// Obtener perfil del usuario autenticado
const perfil = async (req, res) => {
  try {
    const usuario = await User.findById(req.usuario.id).select('-password');
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener perfil', error: error.message });
  }
};

module.exports = { registrar, login, perfil };