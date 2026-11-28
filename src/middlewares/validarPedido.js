function validarPedido(req, res, next) {
  const { cliente, producto, total } = req.body;

  if (!cliente || typeof cliente !== 'string' || !cliente.trim()) {
    return res.status(400).json({ error: 'El cliente es obligatorio' });
  }
  if (!producto || typeof producto !== 'string' || !producto.trim()) {
    return res.status(400).json({ error: 'El producto es obligatorio' });
  }
  if (typeof total !== 'number' || total <= 0) {
    return res.status(400).json({ error: 'El total debe ser un número mayor que 0' });
  }
  next();
}

module.exports = validarPedido;