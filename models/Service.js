const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  name: String,
  icon: String
});

module.exports = mongoose.model('Service', ServiceSchema,'services');
