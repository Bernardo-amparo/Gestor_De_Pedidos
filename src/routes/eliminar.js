const router = require('express').Router();
const { pedidos } = require('../data/store');

router.delete('/:id', (req, res) => {
  const indice = pedidos.findIndex((p) => p.id === Number(req.params.id));
  if (indice === -1) return res.status(404).json({ error: 'Pedido no encontrado' });

  const [eliminado] = pedidos.splice(indice, 1);
  res.json({ mensaje: 'Pedido eliminado', pedido: eliminado });
});

module.exports = router;