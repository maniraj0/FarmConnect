const express = require("express");
const cors = require("cors");
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'FarmConnect API is running',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Weather API
app.get('/api/weather', (req, res) => {
  const { city = "Delhi" } = req.query;
  res.json({
    temperature: 25 + Math.floor(Math.random() * 10),
    humidity: 60 + Math.floor(Math.random() * 20),
    description: "Clear sky",
    city: city
  });
});

// Crop suggestion API
app.post('/api/suggest-crops', (req, res) => {
  const { soilType, rainfall, temperature } = req.body;
  let suggestedCrops = "🌾 Try growing Rice, Maize, or Cotton based on your input.";
  
  if (soilType === "Black" && temperature > 30) {
    suggestedCrops = "🌿 Suitable crops: Cotton, Soybean, and Millets.";
  } else if (soilType === "Alluvial" && rainfall > 100) {
    suggestedCrops = "🌾 Go with Rice, Sugarcane, and Jute.";
  }
  
  res.json({ suggestedCrops });
});

// Mandi prices API
app.get('/api/mandi/prices', (req, res) => {
  const prices = [
    { crop: 'Wheat', price: 2200, market: 'Delhi', change: '+2.5%' },
    { crop: 'Rice', price: 1800, market: 'Mumbai', change: '-1.2%' },
    { crop: 'Cotton', price: 5600, market: 'Bangalore', change: '+5.8%' },
    { crop: 'Soybean', price: 3800, market: 'Indore', change: '+1.8%' },
    { crop: 'Maize', price: 1450, market: 'Hyderabad', change: '-0.5%' }
  ];
  res.json({ success: true, prices, count: prices.length });
});

// Farming tips API
app.get('/api/farming/tips', (req, res) => {
  const tips = [
    { id: 1, title: "Soil Testing", category: "soil", description: "Test soil pH regularly" },
    { id: 2, title: "Water Management", category: "irrigation", description: "Use drip irrigation" },
    { id: 3, title: "Pest Control", category: "protection", description: "Natural pest control methods" }
  ];
  res.json({ success: true, tips });
});

// Loan assistance API
app.post('/api/loans/check', (req, res) => {
  const { income, landSize, cropType } = req.body;
  const eligible = income > 50000 && landSize > 1;
  res.json({ 
    eligible, 
    maxAmount: eligible ? landSize * 50000 : 0,
    schemes: ['PM-KISAN', 'Crop Loan', 'Equipment Loan']
  });
});

// Analytics API
app.post('/api/analytics', (req, res) => {
  console.log('Analytics Event:', req.body);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`🚀 FarmConnect Server running on port ${PORT}`);
  console.log(`📡 Health: http://localhost:${PORT}/api/health`);
});