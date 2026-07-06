const express = require('express');
const {
  getCapitalCalls,
  getCapitalCallById,
  createCapitalCall,
  updateCapitalCall
} = require('../controllers/capitalCallController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(protect, getCapitalCalls)
  .post(protect, createCapitalCall);

router.route('/:id')
  .get(protect, getCapitalCallById)
  .put(protect, updateCapitalCall);

module.exports = router;
