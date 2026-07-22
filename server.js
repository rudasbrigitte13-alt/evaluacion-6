const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');
const morgan = require('morgan');
const mascotasRoutes = require('./src/routes/mascotasRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de Handlebars (.hbs)
app.engine('.hbs', engine({ extname: '.hbs' }));
app.set('view engine', '.hbs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares para procesar datos
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// MONTAJE DE RUTAS CORRECTO
app.use('/api/mascotas', mascotasRoutes);

// Middleware global de manejo de errores (Debe ir AL FINAL de las rutas)
app.use((err, req, res, next) => {
  console.error(err.stack);

  const statusCode = err.status || 500;
  const message = err.message || 'Error interno del servidor';

  if (req.accepts('html') && !req.path.startsWith('/api')) {
    return res.status(statusCode).render('error', {
      titulo: 'Error',
      mensaje: message,
      codigo: statusCode
    });
  }

  return res.status(statusCode).json({
    error: {
      message: message
    }
  });
});

module.exports = app;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
  });
}