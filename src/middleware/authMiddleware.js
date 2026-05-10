const jwt = require('jsonwebtoken');

// Verifica que el token sea válido
const proteger = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ mensaje: 'No tienes autorización, token requerido' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch (error) {
    res.status(401).json({ mensaje: 'Token inválido o expirado' });
  }
};

// Verifica que el usuario tenga el rol requerido
const autorizar = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.usuario.rol)) {
      return res.status(403).json({
        mensaje: `El rol ${req.usuario.rol} no tiene permiso para realizar esta acción`,
      });
    }
    next();
  };
};

module.exports = { proteger, autorizar };