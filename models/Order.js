const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  items: [{
    id: Number,
    name: String,
    price: Number,
    img: String,
    qty: Number,
  }],
  total: { type: Number, required: true },
  customer: {
    name: String,
    phone: String,
    address: String,
    city: String,
    payment: String,
  },
  status: { type: String, default: 'confirmed' },
  userEmail: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
