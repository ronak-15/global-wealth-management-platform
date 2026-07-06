const express = require('express');
const {
  getFamilyOffices,
  getFamilyOfficeById,
  createFamilyOffice,
  updateFamilyOffice,
  deleteFamilyOffice
} = require('../controllers/familyOfficeController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(protect, getFamilyOffices)
  .post(protect, createFamilyOffice);

router.route('/:id')
  .get(protect, getFamilyOfficeById)
  .put(protect, updateFamilyOffice)
  .delete(protect, deleteFamilyOffice);

module.exports = router;
