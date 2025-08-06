const mongoose = require('mongoose');

const NewsSchema = new mongoose.Schema({
  headline: String
});

module.exports = mongoose.model('News', NewsSchema,'news');
