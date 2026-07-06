const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['Capital Call Reminder', 'Dividend Received', 'Portfolio Milestone', 'Asset Appreciation', 'Risk Alert', 'Investment Approval', 'Other'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  read: {
    type: Boolean,
    default: false
  },
  link: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Notification', notificationSchema);
