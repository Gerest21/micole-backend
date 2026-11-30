const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');
require('dotenv').config();

// Cierra la conexión después de todas las pruebas
afterAll(async () => {
  await mongoose.connection.close();
});

describe('Pruebas Unitarias — Autenticación', () => {

  // Prueba 1 — Login exitoso
  test('Debe iniciar sesión con credenciales correctas', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@micole.com',
        password: 'admin123',
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.usuario.rol).toBe('admin');
  });

  // Prueba 2 — Login fallido
  test('Debe rechazar credenciales incorrectas', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@micole.com',
        password: 'contraseñaincorrecta',
      });

    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty('mensaje');
  });

  // Prueba 3 — Login sin email
  test('Debe rechazar login sin email', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        password: 'admin123',
      });

    expect(res.statusCode).toBe(401);
  });

  // Prueba 4 — Acceso sin token
  test('Debe rechazar acceso sin token', async () => {
    const res = await request(app)
      .get('/api/students');

    expect(res.statusCode).toBe(401);
    expect(res.body.mensaje).toBe('No tienes autorización, token requerido');
  });

});