const express = require('express');
const router = express.Router();
const mandiPriceService = require('../services/mandiPriceService');

// GET /api/mandi/prices - Get all current prices
router.get('/prices', (req, res) => {
  try {
    const prices = mandiPriceService.getAllPrices();
    res.json({
      success: true,
      prices,
      count: prices.length,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch prices',
      details: error.message
    });
  }
});

// GET /api/mandi/prices/:location - Get prices by location
router.get('/prices/:location', (req, res) => {
  try {
    const { location } = req.params;
    const prices = mandiPriceService.getPricesByLocation(location);
    
    res.json({
      success: true,
      location,
      prices,
      count: prices.length,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch location prices',
      details: error.message
    });
  }
});

// GET /api/mandi/trending - Get trending crops
router.get('/trending', (req, res) => {
  try {
    const trending = mandiPriceService.getTrendingCrops();
    res.json({
      success: true,
      trending,
      count: trending.length,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch trending data',
      details: error.message
    });
  }
});

// GET /api/mandi/alerts - Get price alerts
router.get('/alerts', (req, res) => {
  try {
    const { crops } = req.query;
    const userCrops = crops ? crops.split(',') : [];
    const alerts = mandiPriceService.getPriceAlerts(userCrops);
    
    res.json({
      success: true,
      alerts,
      count: alerts.length,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch alerts',
      details: error.message
    });
  }
});

// GET /api/mandi/analysis - Get market analysis
router.get('/analysis', (req, res) => {
  try {
    const analysis = mandiPriceService.getMarketAnalysis();
    res.json({
      success: true,
      analysis
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch market analysis',
      details: error.message
    });
  }
});

module.exports = router;