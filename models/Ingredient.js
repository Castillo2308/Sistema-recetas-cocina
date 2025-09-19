const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'El nombre del ingrediente es obligatorio'],
    unique: true,
    trim: true,
    lowercase: true,
    maxlength: [50, 'El nombre no puede exceder 50 caracteres']
  },
  category: {
    type: String,
    enum: [
      'Verduras',
      'Frutas', 
      'Carnes',
      'Pescados y Mariscos',
      'Lácteos',
      'Granos y Cereales',
      'Legumbres',
      'Especias y Condimentos',
      'Aceites y Grasas',
      'Bebidas',
      'Otros'
    ],
    required: [true, 'La categoría es obligatoria']
  },
  nutritionalInfo: {
    caloriesPer100g: { type: Number, min: 0 },
    proteinPer100g: { type: Number, min: 0 },
    carbsPer100g: { type: Number, min: 0 },
    fatPer100g: { type: Number, min: 0 },
    fiberPer100g: { type: Number, min: 0 }
  },
  commonUnits: [{
    type: String,
    trim: true
  }],
  description: {
    type: String,
    maxlength: [200, 'La descripción no puede exceder 200 caracteres']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Índices
ingredientSchema.index({ category: 1 });
ingredientSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Ingredient', ingredientSchema);