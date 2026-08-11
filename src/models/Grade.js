const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: [true, 'El estudiante es obligatorio'],
    },
    studentNombre: {
      type: String,
      required: true,
    },
    materia: {
      type: String,
      required: [true, 'La materia es obligatoria'],
    },
    periodo: {
      type: String,
      required: [true, 'El período es obligatorio'],
    },
    nota: {
      type: Number,
      required: [true, 'La nota es obligatoria'],
      min: 0,
      max: 5,
    },
    observacion: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Grade', gradeSchema);