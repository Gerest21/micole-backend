const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');
require('dotenv').config();

let token;
let studentId;

// Obtiene el token antes de las pruebas
beforeAll(async () => {
  const res = await request(app)
    .post('/api/auth/login')
    .send({
      email: 'admin@micole.com',
      password: 'admin123',
    });
  token = res.body.token;
});

// Cierra la conexión después de todas las pruebas
afterAll(async () => {
  await mongoose.connection.close();
});

describe('Pruebas Unitarias — Estudiantes', () => {

  // Prueba 1 — Crear estudiante
  test('Debe crear un estudiante correctamente', async () => {
    const res = await request(app)
      .post('/api/students')
      .set('Authorization', `Bearer ${token}`)
      .send({
        nombre: 'Pedro Prueba',
        documento: '11111111',
        grado: '3°',
        correo: 'pedro@prueba.com',
        telefono: '3001234567',
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.nombre).toBe('Pedro Prueba');
    expect(res.body.documento).toBe('11111111');
    studentId = res.body._id;
  });

  // Prueba 2 — Obtener estudiantes
  test('Debe obtener la lista de estudiantes', async () => {
    const res = await request(app)
      .get('/api/students')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // Prueba 3 — Crear estudiante con documento duplicado
  test('Debe rechazar documento duplicado', async () => {
    const res = await request(app)
      .post('/api/students')
      .set('Authorization', `Bearer ${token}`)
      .send({
        nombre: 'Otro Estudiante',
        documento: '11111111',
        grado: '4°',
      });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('mensaje');
  });

  // Prueba 4 — Actualizar estudiante
  test('Debe actualizar un estudiante correctamente', async () => {
    const res = await request(app)
      .put(`/api/students/${studentId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        nombre: 'Pedro Prueba Actualizado',
        documento: '11111111',
        grado: '4°',
        correo: 'pedro@prueba.com',
        telefono: '3001234567',
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.nombre).toBe('Pedro Prueba Actualizado');
    expect(res.body.grado).toBe('4°');
  });

  // Prueba 5 — Eliminar estudiante
  test('Debe eliminar un estudiante correctamente', async () => {
    const res = await request(app)
      .delete(`/api/students/${studentId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.mensaje).toBe('Estudiante eliminado correctamente');
  });

});