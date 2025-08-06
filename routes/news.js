const express = require('express');
const News = require('../models/News');
const router = express.Router();

router.get('/', async (req, res) => {
  const news = await News.find();
  res.json(news);
});

module.exports = router;
