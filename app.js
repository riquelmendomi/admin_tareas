const path = require('path');
const express = require('express');
const hbs = require('hbs');

const app = express();
const PORT = 3000;

// Estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Motor de vistas
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Parciales
hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

// Helper: borde sutil por prioridad (minimal)
hbs.registerHelper('priorityClass', function (priority) {
  if (priority === 'alta') return 'border-danger-subtle';
  if (priority === 'media') return 'border-warning-subtle';
  return 'border-primary-subtle';
});

// (Opcional) Home dinámico si creas views/home.hbs
// Si NO lo usas, puedes borrar esta ruta.
app.get('/', (req, res) => {
  res.render('home');
});

// /perfil
app.get('/perfil', (req, res) => {
  res.render('perfil', {
    nombre: 'Ana',
    profesion: 'Desarrolladora Web'
  });
});

// /dashboard
app.get('/dashboard', (req, res) => {
  const data = {
    user: { name: 'Carlos', isAdmin: true },
    projects: [
      {
        name: 'API Gateway',
        isCompleted: false,
        tasks: [
          { description: 'Diseñar endpoints', priority: 'alta', done: false },
          { description: 'Implementar JWT', priority: 'alta', done: true },
          { description: 'Crear documentación', priority: 'media', done: false }
        ]
      },
      {
        name: 'Refactor del Frontend',
        isCompleted: true,
        tasks: [
          { description: 'Migrar a React 18', priority: 'baja', done: true },
          { description: 'Actualizar dependencias', priority: 'baja', done: true }
        ]
      },
      {
        name: 'Base de Datos',
        isCompleted: false,
        tasks: [] // Proyecto sin tareas
      }
    ]
  };

  res.render('dashboard', data);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});