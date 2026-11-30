const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Carga las variables de entorno
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/students', require('./src/routes/students'));
app.use('/api/teachers', require('./src/routes/teachers'));
app.use('/api/grades', require('./src/routes/grades'));
app.use('/api/attendance', require('./src/routes/attendance'));

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ mensaje: 'MiCole Virtual API funcionando ✅' });
});

// Conexión a MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Conectado a MongoDB');
    if (process.env.NODE_ENV !== 'test') {
      app.listen(process.env.PORT || 5000, () => {
        console.log(`🚀 Servidor corriendo en puerto ${process.env.PORT || 5000}`);
      });
    }
  })
  .catch((err) => {
    console.error('❌ Error conectando a MongoDB:', err.message);
  });

module.exports = app;