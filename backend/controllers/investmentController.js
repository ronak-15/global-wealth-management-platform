const Investment = require('../models/Investment');

const getInvestments = async (req, res) => {
  try {
    const investments = await Investment.find({ user: req.user.id }).populate('asset');
    res.status(200).json({ success: true, data: investments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getInvestmentById = async (req, res) => {
  try {
    const investment = await Investment.findById(req.params.id).populate('asset');
    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }
    res.status(200).json({ success: true, data: investment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createInvestment = async (req, res) => {
  try {
    req.body.user = req.user.id;
    const investment = await Investment.create(req.body);
    await investment.populate('asset');
    res.status(201).json({ success: true, data: investment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateInvestment = async (req, res) => {
  try {
    const investment = await Investment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('asset');
    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }
    res.status(200).json({ success: true, data: investment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteInvestment = async (req, res) => {
  try {
    const investment = await Investment.findByIdAndDelete(req.params.id);
    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }
    res.status(200).json({ success: true, message: 'Investment deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getInvestments, getInvestmentById, createInvestment, updateInvestment, deleteInvestment };
