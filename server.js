const express = require('express');
const { Venta } = require('./db');

const app = express();
app.use(express.json());

app.get('/ventas', async (req, res) => {
  const ventas = await Venta.findAll();
  res.json(ventas);
});

app.get('/ventas/:id', async (req, res) => {
  const venta = await Venta.findByPk(req.params.id);
  if (!venta) return res.status(404).json({ error: 'Venta no encontrada' });
  res.json(venta);
});

app.post('/ventas', async (req, res) => {
  const { fecha, cliente, subtotal, iva, total } = req.body;
  const venta = await Venta.create({ fecha, cliente, subtotal, iva, total });
  res.json(venta);
});

app.put('/ventas/:id', async (req, res) => {
  const venta = await Venta.findByPk(req.params.id);
  if (!venta) return res.status(404).json({ error: 'Venta no encontrada' });
  const { fecha, cliente, subtotal, iva, total } = req.body;
  await venta.update({ fecha, cliente, subtotal, iva, total });
  res.json(venta);
});

app.delete('/ventas/:id', async (req, res) => {
  const venta = await Venta.findByPk(req.params.id);
  if (!venta) return res.status(404).json({ error: 'Venta no encontrada' });
  await venta.destroy();
  res.json({ mensaje: 'Venta eliminada correctamente' });
});

app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});