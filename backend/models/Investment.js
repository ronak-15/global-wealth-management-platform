const mongoose = require('mongoose');

const investmentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  asset: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Asset',
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  purchasePrice: {
    type: Number,
    required: true
  },
  tokensPurchased: Number,
  ownershipPercentage: Number,
  expectedIncome: Number,
  rentalYield: Number,
  capitalAppreciation: Number,
  profitDistribution: Number,
  exitValue: Number,
  status: {
    type: String,
    enum: ['Active', 'Sold', 'Pending'],
    default: 'Active'
  },
  notes: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Investment', investmentSchema);
