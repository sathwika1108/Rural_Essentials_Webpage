const express = require('express');
const Contact = require('../models/Contact');
const router = express.Router();

// POST /api/contact
router.post('/', async (req, res) => {
  const { name, message } = req.body;
  await Contact.create({ name, message });
  res.json({ msg: 'Message received!' });
});

module.exports = router;
