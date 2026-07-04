const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  tableId: Number,
  tableName: String,
  date: String,
  time: String,
  name: String,
  phone: String,
  guests: Number,
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
