const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number, // or Number – but your screenshot shows a String
  icon: String
});

module.exports = mongoose.model('Product', ProductSchema, 'products');
// Third parameter explicitly sets the collection name
