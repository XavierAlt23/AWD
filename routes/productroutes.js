const express = require('express');
const router = express.Router();
const Product = require('../module/productmodel');

// DB routes: no business logic (no total calculation)

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Insert multiple products
router.post('/', async (req, res) => {
  const data = req.body;
  if (!data || !Array.isArray(data.products)) {
    return res.status(400).json({ message: 'Se requiere un arreglo "products" en el body' });
  }

  try {
    const docs = data.products.map(p => ({ name: p.name ?? 'Sin nombre', price: Number(p.price) || 0 }));
    const inserted = await Product.insertMany(docs);
    res.status(201).json({ insertedCount: inserted.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
