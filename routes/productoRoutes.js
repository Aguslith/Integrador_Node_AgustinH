const express = require('express');
const router = express.Router();
const {
  crearProducto,
  obtenerProductos,
  obtenerProducto,
  actualizarProducto,
  eliminarProducto,
  actualizarStock,
  productosPorCategoria,
  productosBajoStock
} = require('../controllers/productoController');

// CRUD Básico
router.route('/')
  .post(crearProducto)
  .get(obtenerProductos);

router.route('/:id')
  .get(obtenerProducto)
  .put(actualizarProducto)
  .delete(eliminarProducto);

// Endpoints de Negocio
router.put('/actualizar-stock', actualizarStock);
router.get('/categoria/:categoria', productosPorCategoria);
router.get('/bajo-stock/:cantidad', productosBajoStock);

module.exports = router;