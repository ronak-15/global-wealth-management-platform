const Report = require('../models/Report');

const getReports = async (req, res) => {
  try {
    const reports = await Report.find({ user: req.user.id }).sort({ generatedAt: -1 });
    res.status(200).json({ success: true, data: reports });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getReportById = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }
    res.status(200).json({ success: true, data: report });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createReport = async (req, res) => {
  try {
    req.body.user = req.user.id;
    const report = await Report.create(req.body);
    res.status(201).json({ success: true, data: report });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getReports, getReportById, createReport };
