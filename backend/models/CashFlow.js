const mongoose = require('mongoose');

const cashFlowSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  asset: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Asset'
  },
  type: {
    type: String,
    enum: ['Rental Income', 'Dividend Income', 'Bond Coupons', 'Interest', 'Capital Gains', 'Management Fees', 'Taxes', 'Other'],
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
  date: {
    type: Date,
    default: Date.now
  },
  description: String,
  isForecast: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('CashFlow', cashFlowSchema);
