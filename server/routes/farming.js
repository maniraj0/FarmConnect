const express = require('express');
const router = express.Router();
const FarmingController = require('../controllers/farmingController');

// GET /api/farming/tips
router.get('/tips', FarmingController.getAllTips);

// GET /api/farming/tips/:category
router.get('/tips/:category', FarmingController.getTipsByCategory);

// GET /api/farming/crops
router.get('/crops', FarmingController.getAllCrops);

// GET /api/farming/crops/:cropName
router.get('/crops/:cropName', FarmingController.getCropInfo);

// GET /api/farming/market-prices
router.get('/market-prices', FarmingController.getMarketPrices);

// POST /api/farming/suggest-crops
router.post('/suggest-crops', FarmingController.suggestCrops);

module.exports = router;