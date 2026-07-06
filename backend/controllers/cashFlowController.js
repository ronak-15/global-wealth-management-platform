const CashFlow = require('../models/CashFlow');

const getCashFlows = async (req, res) => {
  try {
    const cashFlows = await CashFlow.find({ user: req.user.id }).populate('asset');
    res.status(200).json({ success: true, data: cashFlows });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCashFlowById = async (req, res) => {
  try {
    const cashFlow = await CashFlow.findById(req.params.id).populate('asset');
    if (!cashFlow) {
      return res.status(404).json({ message: 'Cash flow not found' });
    }
    res.status(200).json({ success: true, data: cashFlow });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createCashFlow = async (req, res) => {
  try {
    req.body.user = req.user.id;
    const cashFlow = await CashFlow.create(req.body);
    await cashFlow.populate('asset');
    res.status(201).json({ success: true, data: cashFlow });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCashFlows, getCashFlowById, createCashFlow };
