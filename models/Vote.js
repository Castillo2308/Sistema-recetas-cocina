const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'El usuario es obligatorio']
  },
  recipe: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Recipe',
    required: [true, 'La receta es obligatoria']
  },
  rating: {
    type: Number,
    required: [true, 'La calificación es obligatoria'],
    min: [1, 'La calificación mínima es 1'],
    max: [5, 'La calificación máxima es 5']
  },
  comment: {
    type: String,
    maxlength: [300, 'El comentario no puede exceder 300 caracteres'],
    trim: true
  }
}, {
  timestamps: true
});

// Índice compuesto único para evitar votos duplicados
voteSchema.index({ user: 1, recipe: 1 }, { unique: true });

// Índices adicionales
voteSchema.index({ recipe: 1 });
voteSchema.index({ rating: -1 });

module.exports = mongoose.model('Vote', voteSchema);