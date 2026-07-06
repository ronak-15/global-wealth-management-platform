const express = require('express');
const {
  getInvestments,
  getInvestmentById,
  createInvestment,
  updateInvestment,
  deleteInvestment
} = require('../controllers/investmentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(protect, getInvestments)
  .post(protect, createInvestment);

router.route('/:id')
  .get(protect, getInvestmentById)
  .put(protect, updateInvestment)
  .delete(protect, deleteInvestment);

module.exports = router;
