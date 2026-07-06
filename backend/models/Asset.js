const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: [
      'Public Equity',
      'ETF',
      'Mutual Funds',
      'Fixed Income',
      'Corporate Bonds',
      'Government Bonds',
      'Commercial Real Estate',
      'Residential Real Estate',
      'Private Equity',
      'Venture Capital',
      'Infrastructure',
      'Private Debt',
      'Gold',
      'Silver',
      'Art',
      'Collectibles',
      'Digital Assets',
      'Cash'
    ],
    required: true
  },
  description: String,
  symbol: String,
  quantity: {
    type: Number,
    default: 0
  },
  purchasePrice: {
    type: Number,
    required: true
  },
  currentPrice: {
    type: Number,
    required: true
  },
  purchaseDate: {
    type: Date,
    default: Date.now
  },
  currency: {
    type: String,
    default: 'USD'
  },
  sector: String,
  industry: String,
  country: String,
  riskRating: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Very High']
  },
  expectedReturn: Number,
  yield: Number,
  irr: Number,
  holdingPeriod: Number,
  liquidityScore: Number,
  minimumInvestment: Number,
  fundManager: String,
  exitStrategy: String,
  isMarketplace: {
    type: Boolean,
    default: false
  },
  tokenized: {
    type: Boolean,
    default: false
  },
  totalTokens: Number,
  tokenPrice: Number,
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  familyOffice: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FamilyOffice'
  },
  documents: [{
    name: String,
    url: String,
    type: String
  }],
  metadata: mongoose.Schema.Types.Mixed
}, {
  timestamps: true
});

module.exports = mongoose.model('Asset', assetSchema);
