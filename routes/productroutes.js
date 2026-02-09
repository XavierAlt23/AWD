const express = require('express');
const router = express.Router();
const Product = require('../module/productmodel');


router.post('/total', async (req, res) => {
  const data = req.body;
  if (!data || !Array.isArray(data.products)) {
    return res.status(400).json({ message: 'Se requiere un arreglo "products" en el body' });
  }

  const products = data.products;
  if (products.length !== 5) {
    return res.status(400).json({ message: 'Se requieren exactamente 5 productos' });
  }

 
  try {
    let total = products.reduce((acc, p) => {
      const price = parseFloat(p.price) || 0;
      return acc + price;
    }, 0);


    
    const saved = [];
    for (const p of products) {
      const prod = new Product({ name: p.name ?? 'Sin nombre', price: Number(p.price) || 0 });
      const s = await prod.save();
      saved.push(s);
    }


    total = Math.round(total * 100) / 100;
    const totalStr = total.toFixed(2);
    return res.status(200).json({ total: totalStr, savedCount: saved.length });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});


router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
