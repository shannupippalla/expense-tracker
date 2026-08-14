const mongoose = require('mongoose');
const IncomeSchema = new mongoose.Schema({
  user: String,
  type: String,
  amount: Number,
  date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Income', IncomeSchema);
