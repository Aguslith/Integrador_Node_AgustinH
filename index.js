const dbconnect = require('./config/db')
const express = require('express');
const mongoose = require('mongoose');
const productoRoutes = require('./routes/productoRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middlewares
app.use(express.json());

// Conexión a MongoDB


// Rutas
app.use('/api/productos', productoRoutes);

// Manejo de errores
app.use(errorHandler);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API de Inventario de Stock');
});

// Iniciar servidor
dbconnect().then(() => {
    app.listen(3000, () => {
        console.log('El servidor está corriendo en el puerto 3000');
    });

}).catch(err => {
    console.log('No se pudo iniciar el servidor debido a un error en la base de datos');
});
