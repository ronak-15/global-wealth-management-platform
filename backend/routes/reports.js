const express = require('express');
const {
  getReports,
  getReportById,
  createReport
} = require('../controllers/reportController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(protect, getReports)
  .post(protect, createReport);

router.route('/:id')
  .get(protect, getReportById);

module.exports = router;
