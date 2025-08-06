// routes/products.js
const router = require('express').Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

