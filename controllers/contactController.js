const Contact = require('../models/Contact');
exports.submitContact = async (req, res) => {
  try {
    const newMsg = new Contact(req.body);
    await newMsg.save();
    res.status(200).json("Message sent");
  } catch (err) {
    res.status(500).json(err);
  }
};
