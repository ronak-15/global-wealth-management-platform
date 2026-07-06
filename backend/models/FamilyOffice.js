const mongoose = require('mongoose');

const familyOfficeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  founder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  members: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    role: String
  }],
  trusts: [{
    name: String,
    description: String,
    beneficiaries: [{
      name: String,
      relationship: String,
      percentage: Number
    }],
    assets: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Asset'
    }]
  }],
  companies: [{
    name: String,
    type: {
      type: String,
      enum: ['Subsidiary', 'Holding']
    },
    registrationNumber: String,
    country: String,
    ownershipPercentage: Number,
    assets: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Asset'
    }]
  }],
  investmentAccounts: [{
    name: String,
    type: String,
    institution: String,
    accountNumber: String,
    assets: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Asset'
    }]
  }],
  offshoreHoldings: [{
    name: String,
    jurisdiction: String,
    type: String,
    assets: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Asset'
    }]
  }],
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('FamilyOffice', familyOfficeSchema);
