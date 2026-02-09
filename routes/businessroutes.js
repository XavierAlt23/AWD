const express = require('express');
const router = express.Router();

// Business rules: calculate total but do NOT save to DB
router.post('/products/total', async (req, res) => {
  const data = req.body;
  if (!data || !Array.isArray(data.products)) {
    return res.status(400).json({ message: 'Se requiere un arreglo "products" en el body' });
  }

  try {
    const total = data.products.reduce((acc, p) => {
      const price = parseFloat(p.price) || 0;
      return acc + price;
    }, 0);
    const rounded = Math.round(total * 100) / 100;
    return res.status(200).json({ total: rounded.toFixed(2) });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;
