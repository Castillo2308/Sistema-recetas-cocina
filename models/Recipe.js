const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'El título de la receta es obligatorio'],
    trim: true,
    maxlength: [100, 'El título no puede exceder 100 caracteres']
  },
  description: {
    type: String,
    required: [true, 'La descripción es obligatoria'],
    maxlength: [500, 'La descripción no puede exceder 500 caracteres']
  },
  instructions: {
    type: String,
    required: [true, 'Las instrucciones son obligatorias']
  },
  preparationTime: {
    type: Number,
    required: [true, 'El tiempo de preparación es obligatorio'],
    min: [1, 'El tiempo de preparación debe ser mayor a 0 minutos']
  },
  cookingTime: {
    type: Number,
    required: [true, 'El tiempo de cocción es obligatorio'],
    min: [0, 'El tiempo de cocción no puede ser negativo']
  },
  servings: {
    type: Number,
    required: [true, 'El número de porciones es obligatorio'],
    min: [1, 'Debe servir al menos 1 porción']
  },
  difficulty: {
    type: String,
    enum: ['Fácil', 'Intermedio', 'Difícil'],
    required: [true, 'La dificultad es obligatoria']
  },
  category: {
    type: String,
    enum: ['Desayuno', 'Almuerzo', 'Cena', 'Postre', 'Snack', 'Bebida'],
    required: [true, 'La categoría es obligatoria']
  },
  ingredients: [{
    ingredient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Ingredient',
      required: true
    },
    quantity: {
      type: String,
      required: [true, 'La cantidad es obligatoria']
    },
    unit: {
      type: String,
      required: [true, 'La unidad es obligatoria']
    }
  }],
  image: {
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    path: String
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'El autor es obligatorio']
  },
  tags: [{
    type: String,
    trim: true
  }],
  nutritionalInfo: {
    calories: { type: Number, min: 0 },
    protein: { type: Number, min: 0 },
    carbs: { type: Number, min: 0 },
    fat: { type: Number, min: 0 },
    fiber: { type: Number, min: 0 }
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  totalVotes: {
    type: Number,
    default: 0
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  }
}, {
  timestamps: true
});

// Índices para mejorar performance
recipeSchema.index({ title: 'text', description: 'text', tags: 'text' });
recipeSchema.index({ category: 1 });
recipeSchema.index({ difficulty: 1 });
recipeSchema.index({ author: 1 });
recipeSchema.index({ averageRating: -1 });

// Virtual para tiempo total
recipeSchema.virtual('totalTime').get(function() {
  return this.preparationTime + this.cookingTime;
});

// Middleware para poblar referencias automáticamente
recipeSchema.pre(/^find/, function(next) {
  this.populate('author', 'username firstName lastName avatar')
      .populate('ingredients.ingredient', 'name category');
  next();
});

recipeSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Recipe', recipeSchema);