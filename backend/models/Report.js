const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['Monthly Report', 'Annual Wealth Report', 'Investment Summary', 'Asset Allocation Report', 'Risk Report', 'Cash Flow Report', 'Portfolio Performance'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  fileUrl: String,
  generatedAt: {
    type: Date,
    default: Date.now
  },
  period: {
    start: Date,
    end: Date
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Report', reportSchema);
