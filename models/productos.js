const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const productoSchema = new Schema({
  nombre: { 
    type: String, 
    required: [true, 'El nombre es requerido'],
    trim: true,
    maxlength: [100, 'El nombre no puede exceder los 100 caracteres']
  },
  descripcion: { 
    type: String, 
    trim: true,
    maxlength: [500, 'La descripción no puede exceder los 500 caracteres']
  },
  precio: { 
    type: Number, 
    required: [true, 'El precio es requerido'],
    min: [0, 'El precio no puede ser negativo']
  },
  cantidad: { 
    type: Number, 
    required: [true, 'La cantidad es requerida'],
    min: [0, 'La cantidad no puede ser negativa'],
    default: 0
  },
  categoria: { 
    type: String, 
    trim: true,
    enum: {
      values: ['Electrónica', 'Ropa', 'Alimentos', 'Hogar', 'Otros'],
      message: 'Categoría no válida'
    },
    required: [true, 'La categoría es requerida']
  },
  fechaIngreso: { 
    type: Date, 
    default: Date.now 
  },
  activo: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Índice para búsquedas por nombre y categoría
productoSchema.index({ nombre: 'text', categoria: 'text' });

module.exports = mongoose.model('Producto', productoSchema);