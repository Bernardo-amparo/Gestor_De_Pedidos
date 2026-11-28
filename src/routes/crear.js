const router = require('express').Router();
const { pedidos, nextId } = require('../data/store');
const validarPedido = require('../middlewares/validarPedido');

router.post('/', validarPedido, (req, res) => {
  const { cliente, producto, total } = req.body;
  const pedido = {
    id: nextId(),
    cliente,
    producto,
    total,
    estado: 'pendiente',
    fecha: new Date().toISOString()
  };
  pedidos.push(pedido);
  res.status(201).json(pedido);
});

module.exports = router;