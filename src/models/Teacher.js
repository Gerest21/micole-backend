const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
    },
    documento: {
      type: String,
      required: [true, 'El documento es obligatorio'],
      unique: true,
      trim: true,
    },
    materia: {
      type: String,
      required: [true, 'La materia es obligatoria'],
    },
    grados: {
      type: [String],
      default: [],
    },
    correo: {
      type: String,
      trim: true,
      default: '',
    },
    telefono: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Teacher', teacherSchema);