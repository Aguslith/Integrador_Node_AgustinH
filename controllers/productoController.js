const Producto = require('../models/productos');

// CRUD Básico
exports.crearProducto = async (req, res, next) => {
  try {
    const producto = await Producto.create(req.body);
    res.status(201).json({
      success: true,
      data: producto
    });
  } catch (err) {
    next(err);
  }
};

exports.obtenerProductos = async (req, res, next) => {
  try {
    const productos = await Producto.find({ activo: true });
    res.status(200).json({
      success: true,
      count: productos.length,
      data: productos
    });
  } catch (err) {
    next(err);
  }
};

exports.obtenerProducto = async (req, res, next) => {
  try {
    const producto = await Producto.findById(req.params.id);
    
    if (!producto || !producto.activo) {
      return res.status(404).json({
        success: false,
        error: 'Producto no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: producto
    });
  } catch (err) {
    next(err);
  }
};

exports.actualizarProducto = async (req, res, next) => {
  try {
    const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!producto || !producto.activo) {
      return res.status(404).json({
        success: false,
        error: 'Producto no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: producto
    });
  } catch (err) {
    next(err);
  }
};

exports.eliminarProducto = async (req, res, next) => {
  try {
    const producto = await Producto.findByIdAndUpdate(req.params.id, { activo: false }, {
      new: true
    });

    if (!producto) {
      return res.status(404).json({
        success: false,
        error: 'Producto no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};

// Endpoints de Negocio
exports.actualizarStock = async (req, res, next) => {
  try {
    const { productos } = req.body;
    
    if (!productos || !Array.isArray(productos)) {
      return res.status(400).json({
        success: false,
        error: 'Se requiere un array de productos con id y cantidad'
      });
    }

    const bulkOps = productos.map(item => ({
      updateOne: {
        filter: { _id: item.id, activo: true },
        update: { $set: { cantidad: item.cantidad } }
      }
    }));

    const result = await Producto.bulkWrite(bulkOps);

    res.status(200).json({
      success: true,
      message: 'Stock actualizado correctamente',
      productosActualizados: result.modifiedCount,
      productosNoEncontrados: productos.length - result.modifiedCount
    });
  } catch (err) {
    next(err);
  }
};

exports.productosPorCategoria = async (req, res, next) => {
  try {
    const productos = await Producto.find({ 
      categoria: req.params.categoria,
      activo: true 
    }).sort('-fechaIngreso');

    res.status(200).json({
      success: true,
      count: productos.length,
      data: productos
    });
  } catch (err) {
    next(err);
  }
};

exports.productosBajoStock = async (req, res, next) => {
  try {
    const cantidad = parseInt(req.params.cantidad);
    
    if (isNaN(cantidad)) {
      return res.status(400).json({
        success: false,
        error: 'La cantidad debe ser un número válido'
      });
    }

    const productos = await Producto.find({ 
      cantidad: { $lt: cantidad },
      activo: true 
    }).sort('cantidad');

    res.status(200).json({
      success: true,
      count: productos.length,
      data: productos
    });
  } catch (err) {
    next(err);
  }
};