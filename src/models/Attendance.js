const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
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
    fecha: {
      type: String,
      required: [true, 'La fecha es obligatoria'],
    },
    estado: {
      type: String,
      enum: ['Presente', 'Ausente', 'Tardanza', 'Excusa'],
      required: [true, 'El estado es obligatorio'],
    },
    observacion: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Attendance', attendanceSchema);