const mongoose = require('mongoose');

const capitalCallSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  investment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Investment',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'USD'
  },
  dueDate: {
    type: Date,
    required: true
  },
  paidDate: Date,
  status: {
    type: String,
    enum: ['Upcoming', 'Paid', 'Missed'],
    default: 'Upcoming'
  },
  description: String,
  paymentReference: String
}, {
  timestamps: true
});

module.exports = mongoose.model('CapitalCall', capitalCallSchema);
