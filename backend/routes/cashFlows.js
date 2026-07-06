const express = require('express');
const {
  getCashFlows,
  getCashFlowById,
  createCashFlow
} = require('../controllers/cashFlowController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(protect, getCashFlows)
  .post(protect, createCashFlow);

router.route('/:id')
  .get(protect, getCashFlowById);

module.exports = router;
