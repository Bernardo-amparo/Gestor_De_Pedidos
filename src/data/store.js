const pedidos = [];
let contador = 1;

module.exports = {
  pedidos,
  nextId: () => contador++
};