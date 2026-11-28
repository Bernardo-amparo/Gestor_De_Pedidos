const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Gestión de Pedidos' });
});

// Carga automática de todas las rutas de src/routes
const routesDir = path.join(__dirname, 'routes');
fs.readdirSync(routesDir)
  .filter((archivo) => archivo.endsWith('.js'))
  .forEach((archivo) => {
    app.use('/api/pedidos', require(path.join(routesDir, archivo)));
  });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));