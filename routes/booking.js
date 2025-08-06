const express = require('express');
const Booking = require('../models/Booking');
const Product = require('../models/Product');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

function auth(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ msg: 'No token' });
  try {
    const decoded = jwt.verify(token.split(' ')[1], process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ msg: 'Invalid token' });
  }
}

// POST /api/bookings    (create booking)
router.post('/', auth, async (req, res) => {
  const { products } = req.body; // Array of product ids
  const booking = new Booking({ user: req.user.id, products });
  await booking.save();
  res.json({ msg: 'Booking created!' });
});

// GET /api/bookings/me  (my bookings)
router.get('/me', auth, async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id }).populate('products');
  res.json(bookings);
});

module.exports = router;
