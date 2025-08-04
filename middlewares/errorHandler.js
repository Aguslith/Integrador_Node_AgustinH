const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Errores de validación de Mongoose
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({
      success: false,
      error: messages
    });
  }

  // Error de duplicado (unique)
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      error: 'El producto ya existe en la base de datos'
    });
  }

  // Error de ObjectId no válido
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      error: 'ID de producto no válido'
    });
  }

  // Error por defecto
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor'
  });
};

module.exports = errorHandler;