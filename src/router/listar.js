const router = require('express').Router();
const { pedidos } = require('../data/store');

router.get('/', (req, res) => {
  const { estado } = req.query;
  const resultado = estado ? pedidos.filter((p) => p.estado === estado) : pedidos;
  res.json(resultado);
});

router.get('/:id', (req, res) => {
  const pedido = pedidos.find((p) => p.id === Number(req.params.id));
  if (!pedido) return res.status(404).json({ error: 'Pedido no encontrado' });
  res.json(pedido);
});

module.exports = router;