const router = require('express').Router();
const { pedidos } = require('../data/store');

const ESTADOS = ['pendiente', 'pagado', 'entregado'];

router.put('/:id', (req, res) => {
  const pedido = pedidos.find((p) => p.id === Number(req.params.id));
  if (!pedido) return res.status(404).json({ error: 'Pedido no encontrado' });

  const { cliente, producto, total, estado } = req.body;
  if (estado && !ESTADOS.includes(estado)) {
    return res.status(400).json({ error: 'Estado inválido' });
  }

  if (cliente !== undefined) pedido.cliente = cliente;
  if (producto !== undefined) pedido.producto = producto;
  if (total !== undefined) pedido.total = total;
  if (estado !== undefined) pedido.estado = estado;

  res.json(pedido);
});

module.exports = router;