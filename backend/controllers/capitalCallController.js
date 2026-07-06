const CapitalCall = require('../models/CapitalCall');

const getCapitalCalls = async (req, res) => {
  try {
    const capitalCalls = await CapitalCall.find({ user: req.user.id }).populate('investment');
    res.status(200).json({ success: true, data: capitalCalls });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCapitalCallById = async (req, res) => {
  try {
    const capitalCall = await CapitalCall.findById(req.params.id).populate('investment');
    if (!capitalCall) {
      return res.status(404).json({ message: 'Capital call not found' });
    }
    res.status(200).json({ success: true, data: capitalCall });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createCapitalCall = async (req, res) => {
  try {
    req.body.user = req.user.id;
    const capitalCall = await CapitalCall.create(req.body);
    await capitalCall.populate('investment');
    res.status(201).json({ success: true, data: capitalCall });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCapitalCall = async (req, res) => {
  try {
    const capitalCall = await CapitalCall.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('investment');
    if (!capitalCall) {
      return res.status(404).json({ message: 'Capital call not found' });
    }
    res.status(200).json({ success: true, data: capitalCall });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCapitalCalls, getCapitalCallById, createCapitalCall, updateCapitalCall };
