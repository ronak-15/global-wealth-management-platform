const express = require('express');
const {
  getAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset,
  getMarketplaceAssets
} = require('../controllers/assetController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(protect, getAssets)
  .post(protect, createAsset);

router.route('/marketplace')
  .get(getMarketplaceAssets);

router.route('/:id')
  .get(protect, getAssetById)
  .put(protect, updateAsset)
  .delete(protect, deleteAsset);

module.exports = router;
